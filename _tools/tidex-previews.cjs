// After replacing any full-size Tidex screenshots, run with Node and sharp.
// The website is static. Neither Node nor sharp is required to serve it.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const root = path.resolve(__dirname, '../projects/tidex');
const file = path.join(root, 'index.html');
const html = fs.readFileSync(file, 'utf8');
const views = Array.from(html.matchAll(/data-view="([a-z]+)"/g), match => match[1]);
const target = path.join(root, 'screens', 'standard');

async function generate() {
  fs.mkdirSync(target, {recursive:true});
  const images = [];
  for (const name of views) {
    const first = name === views[0];
    for (const theme of ['dark', 'light']) {
      const filename = name + '-' + theme + '.webp';
      const source = sharp(path.join(root, 'screens', filename));
      const {width, height} = await source.metadata();
      if (width !== 3072 || height !== 1792) throw Error('Expected 3072 × 1792 for ' + filename);
      await source.clone().resize(1536).webp({quality:87, effort:6, smartSubsample:true})
        .toFile(path.join(target, filename));
      const quick = await source.resize(first ? 1296 : 432)
        .webp({quality:first ? 76 : 49, effort:6, smartSubsample:true}).toBuffer();
      images.push('                <img data-quick="' + name + '" class="' + theme +
        '" alt="" aria-hidden="true"' + (first ? '' : ' hidden') +
        ' src="data:image/webp;base64,' + quick.toString('base64') + '">');
    }
  }
  const block = /(<!-- quick:start -->)[\s\S]*?(<!-- quick:end -->)/;
  if (!images.length || !block.test(html)) throw Error('Missing gallery or preview block');
  fs.writeFileSync(file, html.replace(block, (_, start, end) =>
    [start, ...images, '                ' + end].join('\n')));
}

generate().catch(error => { console.error(error); process.exitCode = 1; });
