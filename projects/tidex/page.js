import {mountScreens} from '/assets/showcase/screen-gallery.js';

const root = document.documentElement;
const $ = selector => document.querySelector(selector);
const contact = $('#contact');

function paintTheme() {
  const dark = root.dataset.theme === 'dark';
  const icon = dark
    ? 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1'
    : 'M21 13a9 9 0 1 1-10-10 8 8 0 0 0 10 10Z';
  $('#theme').innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icon}"/></svg>`;
  $('#theme').title = dark ? '切到浅色' : '切到深色';
  $('#theme').setAttribute('aria-label', $('#theme').title);
}

$('#theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('tidex.theme', root.dataset.theme); } catch {}
  paintTheme();
  showExcerpt();
});
$('#trial').addEventListener('click', () => contact.showModal());
contact.addEventListener('click', event => { if (event.target === contact) contact.close(); });
paintTheme();
mountScreens('Tidex');

// The question and the matching close-up use the same index and screenshot set.
const questions = [...document.querySelectorAll('.question button')];
const excerpts = [...document.querySelectorAll('.excerpt')];
function showExcerpt() {
  const image = $('.excerpt:not([hidden]) img');
  const src = './screens/' + image.dataset.screen + '-' + root.dataset.theme + '.webp';
  if (image.getAttribute('src') !== src) image.src = src;
}

questions.forEach((button, index) => {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-expanded') === 'true') return;
    questions.forEach((item, i) => {
      const active = index === i;
      item.setAttribute('aria-expanded',String(active));
      item.setAttribute('aria-disabled',String(active));
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
      excerpts[i].hidden = !active;
    });
    showExcerpt();
  });
});
showExcerpt();

const links = [...document.querySelectorAll('nav a')];
const chapters = links.map(link => document.getElementById(link.hash.slice(1)));
let lastChapter = -1;
function highlightChapter() {
  const atEnd = window.innerHeight + window.scrollY >= root.scrollHeight - 3;
  let current = 0;
  chapters.forEach((section, i) => {
    if ((atEnd && window.scrollY > 0) || section.getBoundingClientRect().top <= window.innerHeight * .33) current = i;
  });
  if (lastChapter === current) return;
  lastChapter = current;
  links.forEach((link, i) => {
    if (i === current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlightChapter, {passive:true});
window.addEventListener('resize', highlightChapter);
highlightChapter();

// Interpolate two cubic curves per swell. Render once and let the SVG scale with the page.
function drawTide() {
  const group = $('#waves');
  function curve(start, end, position) {
    const p = start.map((n, i) => Math.round(n + (end[i] - n) * position));
    return 'M0 ' + p[0] + ' C' + p.slice(1,7).join(' ') + ' S' + p.slice(7).join(' ');
  }
  function path(d, opacity, fill) {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    line.setAttribute('d', d);
    line.setAttribute('opacity', opacity);
    if (fill) line.setAttribute('fill','url(#water)');
    else {
      line.setAttribute('stroke','url(#foam)');
      line.setAttribute('stroke-width','.95');
    }
    group.append(line);
  }
  function swell(crest, foot, strength) {
    path(curve(crest,foot,0) + ' V750H0Z', strength, true);
    for (let i=0; i<48; i++) {
      const t = i/48;
      const alpha = i === 0 ? .69 : (.26 - .22*t);
      path(curve(crest,foot,t*(.5 + t*.5)), strength*alpha);
    }
  }
  swell([236, 237,68, 341,461, 736,456, 1318,69, 1600,182],
        [330, 234,388, 366,327, 770,515, 1262,340, 1600,390], .47);
  swell([132, 248,203, 277,485, 762,423, 1412,130, 1600,264],
        [400, 213,275, 335,434, 775,452, 1395,525, 1600,165], .83);
  swell([380, 121,229, 402,391, 828,484, 1337,487, 1600,129],
        [516, 198,395, 361,381, 841,528, 1429,253, 1600,495], .54);
}
drawTide();
