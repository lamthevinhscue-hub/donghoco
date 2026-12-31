import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { parse } from 'parse5';

function* elements(node, tag) {
  if (node.tagName === tag) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child, tag);
}

function attr(node, name) {
  return node?.attrs.find((item) => item.name === name)?.value;
}

function text(node) {
  return node.value ?? (node.childNodes ?? []).map(text).join('');
}

function page(route) {
  const dom = parse(readFileSync(new URL(`../dist${route}index.html`, import.meta.url), 'utf8'));
  const schemas = [...elements(dom, 'script')]
    .filter((node) => attr(node, 'type') === 'application/ld+json')
    .map((node) => JSON.parse(text(node)));
  return { dom, schemas };
}

for (const slug of ['iwc', 'zenith']) {
  const published = '2026-07-31';
  const route = `/thuong-hieu/${slug}/`;
  const { dom, schemas } = page(route);
  const articles = schemas.filter((schema) => schema['@type'] === 'Article');
  assert.equal(articles.length, 1, route);
  const [article] = articles;
  const canonical = [...elements(dom, 'link')].find((node) => attr(node, 'rel') === 'canonical');
  const headline = [...elements(dom, 'h1')][0];
  const header = [...elements(dom, 'header')].find((node) => [...elements(node, 'h1')].includes(headline));
  assert.equal(article['@context'], 'https://schema.org', route);
  assert.equal(article.inLanguage, 'vi-VN', route);
  assert.equal(article.mainEntityOfPage['@id'], attr(canonical, 'href'), route);
  assert.equal(article.headline, text(headline).trim(), route);
  assert.ok([...elements(header, 'p')].some((node) => text(node).trim() === article.description), route);
  assert.equal(article.datePublished, published, route);
  assert.ok(!('dateModified' in article), route);
  assert.deepEqual([...elements(header, 'time')].map((node) => attr(node, 'datetime')), [published], route);
  assert.equal(article.author.name, 'Anh Vinh', route);
  assert.equal(article.publisher.name, 'Đồng Hồ Cơ', route);
  // Hai hồ sơ này chưa có ảnh đại diện bài viết trong phần đầu trang.
  assert.ok(![...elements(header, 'figure')].length && !('image' in article), route);
  console.log(`${route} Article khớp hồ sơ`);
}

assert.ok(!page('/thuong-hieu/rolex/').schemas.some((schema) => schema['@type'] === 'Article'));
assert.equal(page('/en/brands/iwc/').schemas.filter((schema) => schema['@type'] === 'Article').length, 1);

for (const [route, asset] of [
  ['/co-che/chuyen-dong-co/', 'chuyen-dong-co-nguyen-ly-vi'],
  ['/en/mechanisms/how-a-mechanical-watch-works/', 'chuyen-dong-co-nguyen-ly-en'],
  ['/co-che/tru-cot/', 'tru-cot-nguyen-ly-vi'],
  ['/en/mechanisms/power-reserve/', 'tru-cot-nguyen-ly-en'],
]) {
  const { dom, schemas } = page(route);
  const src = `/videos/${asset}.mp4`;
  const poster = `/videos/${asset}.jpg`;
  const video = [...elements(dom, 'video')].find((node) => [...elements(node, 'source')].some((source) => attr(source, 'src') === src));
  assert.equal(attr(video, 'poster'), poster, route);
  assert.ok(existsSync(new URL(`../dist${src}`, import.meta.url)), src);
  assert.ok(existsSync(new URL(`../dist${poster}`, import.meta.url)), poster);
  assert.ok(!schemas.some((schema) => schema['@type'] === 'VideoObject'), route);
  console.log(`${route} MP4 và poster khớp; đang chờ ngày công bố video`);
}
