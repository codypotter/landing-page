// Absolute social URLs are external to Parcel, so include the PNG explicitly.
const { readFileSync, writeFileSync } = require('node:fs');
const { createHash } = require('node:crypto');

const image = readFileSync('src/og-image.png');
const hash = createHash('sha256').update(image).digest('hex').slice(0, 12);
const filename = `og-image-${hash}.png`;
const html = readFileSync('dist/index.html', 'utf8');
const url = 'https://codypotter.com/og-image.png';
if (html.split(url).length !== 3) {
  throw new Error('Expected both Open Graph and Twitter image URLs');
}
const preview = html.replaceAll(url, `https://codypotter.com/${filename}`)
  .replace(/(property="og:image:width" content=")\d+"/, (_, prefix) => prefix + image.readUInt32BE(16) + '"')
  .replace(/(property="og:image:height" content=")\d+"/, (_, prefix) => prefix + image.readUInt32BE(20) + '"');

// Keep the original path available for previously shared links.
writeFileSync('dist/og-image.png', image);
writeFileSync(`dist/${filename}`, image);
writeFileSync('dist/index.html', preview);
