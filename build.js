// Builds the one-page site into dist/ from the content/*.json files.
// No dependencies: run with `node build.js`.
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const OUT = path.join(ROOT, 'dist');

const read = (name) => JSON.parse(fs.readFileSync(path.join(ROOT, 'content', name + '.json'), 'utf8'));
const esc = (v) => String(v == null ? '' : v)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const lines = (v) => esc(v).replace(/\r?\n/g, '<br>');
const paras = (v) => String(v || '').split(/\n\s*\n/).filter((p) => p.trim())
  .map((p) => '<p>' + lines(p.trim()) + '</p>').join('\n');
const isExternal = (url) => /^https?:\/\//i.test(url || '');
const link = (url, label, cls) => {
  if (!label) return '';
  const ext = isExternal(url) ? ' target="_blank" rel="noopener"' : '';
  return `<a class="${cls}" href="${esc(url || '#')}"${ext}>${esc(label)}</a>`;
};
const color = (c) => (/^#[0-9a-f]{3,8}$/i.test(c || '') ? c : '#3B3B3F');

const site = read('site');
const header = read('header');
const hero = read('hero');
const statement = read('statement');
const features = read('features');
const finishes = read('finishes');
const lifestyle = read('lifestyle');
const specs = read('specs');
const about = read('about');
const buy = read('buy');
const footer = read('footer');

const colours = (finishes.colours || []).map((c) => ({ ...c, color: color(c.color) }));
const first = colours[0] || { name: '', color: '#3B3B3F', image: '' };
const heroPhoto = hero.image || first.image || '';

const logo = header.logo_image
  ? `<img src="${esc(header.logo_image)}" alt="${esc(header.logo_text || 'Logo')}">`
  : esc(header.logo_text);

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(site.page_title)}</title>
<meta name="description" content="${esc(site.description)}">
<meta property="og:title" content="${esc(site.page_title)}">
<meta property="og:description" content="${esc(site.description)}">
${site.share_image ? `<meta property="og:image" content="${esc(site.share_image)}">` : ''}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
</head>
<body>

<header class="site-header">
  <div class="wrap">
    <a class="logo" href="#top">${logo}</a>
    ${link(header.button_link, header.button_label, 'btn btn-line')}
  </div>
</header>

<main>
<section id="top" class="wrap hero">
  <div class="hero-copy">
    ${hero.eyebrow ? `<p class="eyebrow">${esc(hero.eyebrow)}</p>` : ''}
    <h1>${lines(hero.title)}</h1>
    ${hero.text ? `<p class="hero-text">${lines(hero.text)}</p>` : ''}
    <div class="btn-row">
      ${link(hero.button1_link, hero.button1_label, 'btn btn-solid')}
      ${link(hero.button2_link, hero.button2_label, 'btn btn-line')}
    </div>
  </div>
  <div class="hero-media" data-hero-image="${esc(hero.image)}">
    <img class="photo" src="${esc(heroPhoto)}" alt="${esc(hero.title.replace(/\n/g, ' '))}"${heroPhoto ? '' : ' hidden'}>
    <div class="bottle" aria-hidden="true" style="--bottle: ${first.color}"${heroPhoto ? ' hidden' : ''}><div class="cap"></div><div class="neck"></div><div class="body"></div></div>
    ${colours.length ? `<p class="caption" data-finish-name>${esc(first.name)}</p>` : ''}
  </div>
</section>

<section class="statement">
  <div class="wrap">
    <p class="eyebrow">${esc(statement.label)}</p>
    <p class="statement-text">${lines(statement.text)}</p>
  </div>
</section>

<section class="wrap features" aria-label="Features">
  <div class="feature-grid">
${(features.items || []).map((f) => `    <div class="feature">
      <p class="feature-value">${esc(f.value)}</p>
      <p class="feature-label">${esc(f.label)}</p>
      <p class="feature-text">${lines(f.text)}</p>
    </div>`).join('\n')}
  </div>
</section>

${colours.length ? `<section class="finishes" id="finishes">
  <div class="wrap">
    <div class="finishes-copy">
      <p class="eyebrow">${esc(finishes.eyebrow)}</p>
      <h2>${lines(finishes.title)}</h2>
      <p class="finishes-text">${lines(finishes.text)}</p>
      <div class="swatches" role="group" aria-label="Choose a finish">
${colours.map((c, i) => `        <button type="button" class="swatch" aria-label="${esc(c.name)}" aria-pressed="${i === 0}" data-name="${esc(c.name)}" data-color="${c.color}" data-image="${esc(c.image)}"><span style="background: ${c.color}"></span></button>`).join('\n')}
      </div>
      <p class="finish-name" data-finish-name>${esc(first.name)}</p>
    </div>
    <div class="finish-grid">
${colours.map((c) => `      <div class="finish-card">
        <p class="caption">${esc(c.name)}</p>
        ${c.image
          ? `<img src="${esc(c.image)}" alt="${esc(c.name)} finish" loading="lazy">`
          : `<div class="bottle small" aria-hidden="true" style="--bottle: ${c.color}"><div class="cap"></div><div class="neck"></div><div class="body"></div></div>`}
      </div>`).join('\n')}
    </div>
  </div>
</section>` : ''}

<section class="lifestyle" aria-label="Lifestyle">
  ${lifestyle.image
    ? `<img src="${esc(lifestyle.image)}" alt="${esc(lifestyle.alt)}" loading="lazy">`
    : '<p class="caption">Lifestyle photo goes here</p>'}
</section>

<section id="specs" class="wrap specs">
  <div class="specs-head">
    <p class="eyebrow">${esc(specs.eyebrow)}</p>
    <h2>${esc(specs.title)}</h2>
    ${specs.pdf_file ? link(specs.pdf_file, specs.pdf_label, 'text-link') : ''}
  </div>
  <dl class="spec-list">
${(specs.rows || []).map((r) => `    <dt>${esc(r.label)}</dt><dd>${esc(r.value)}</dd>`).join('\n')}
  </dl>
</section>

<section id="about" class="about">
  <div class="wrap">
    <div class="about-media">
      ${about.image
        ? `<img src="${esc(about.image)}" alt="${esc(about.title)}" loading="lazy">`
        : '<p class="caption">Studio photo goes here</p>'}
    </div>
    <div class="about-copy">
      <p class="eyebrow">${esc(about.eyebrow)}</p>
      <h2>${lines(about.title)}</h2>
      <div class="about-text">${paras(about.text)}</div>
    </div>
  </div>
</section>

<section id="buy" class="buy">
  <div class="wrap">
    <h2>${lines(buy.title)}</h2>
    ${link(buy.button_link, buy.button_label, 'btn btn-dark')}
  </div>
</section>
</main>

<footer id="contact" class="wrap site-footer">
  <div class="footer-top">
    <p class="logo">${logo}</p>
    <div class="footer-cols">
      <div>
        <span class="eyebrow">${esc(footer.contact_title)}</span>
        ${footer.email ? (footer.email.includes('@') ? `<a href="mailto:${esc(footer.email)}">${esc(footer.email)}</a>` : `<span>${esc(footer.email)}</span>`) : ''}
        ${footer.phone ? `<span>${esc(footer.phone)}</span>` : ''}
      </div>
      ${(footer.socials || []).length ? `<div>
        <span class="eyebrow">${esc(footer.social_title)}</span>
        ${footer.socials.map((s) => link(s.url, s.label, '')).join('\n        ')}
      </div>` : ''}
    </div>
  </div>
  <p class="copyright">${esc(footer.copyright)}</p>
</footer>

<script src="/site.js"></script>
</body>
</html>
`;

// Write output
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'index.html'), html);
fs.copyFileSync(path.join(ROOT, 'src', 'styles.css'), path.join(OUT, 'styles.css'));
fs.copyFileSync(path.join(ROOT, 'src', 'site.js'), path.join(OUT, 'site.js'));
fs.cpSync(path.join(ROOT, 'admin'), path.join(OUT, 'admin'), { recursive: true });
fs.cpSync(path.join(ROOT, 'images'), path.join(OUT, 'images'), { recursive: true });
console.log('Built dist/index.html');
