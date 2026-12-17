import {mountScreens} from '/assets/showcase/screen-gallery.js?v=2';

const root = document.documentElement;
const $ = selector => document.querySelector(selector);
const contact = $('#contact');
const trial = $('#trial');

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
function placeContact() {
  const rect = trial.getBoundingClientRect();
  const viewport = root.clientWidth;
  const width = Math.min(244, viewport - 24);
  const center = rect.left + rect.width / 2;
  const left = Math.max(12, Math.min(center - width / 2, viewport - width - 12));
  contact.style.setProperty('--left', left + 'px');
  contact.style.setProperty('--top', (rect.bottom + 10) + 'px');
  contact.style.setProperty('--arrow', (center - left - 1) + 'px');
}

if ('showPopover' in contact) {
  contact.addEventListener('beforetoggle', event => {
    if (event.newState === 'open') placeContact();
  });
} else {
  // Older WebViews without native light dismissal.
  const toggle = open => {
    if (open) placeContact();
    contact.toggleAttribute('data-open', open);
    trial.setAttribute('aria-expanded', String(open));
  };
  trial.addEventListener('click', () => toggle(!contact.hasAttribute('data-open')));
  document.addEventListener('click', event => {
    if (!contact.contains(event.target) && !trial.contains(event.target)) toggle(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') toggle(false);
  });
}
// The header sticks to the top, so scrolling never changes the anchor position.
window.addEventListener('resize', () => {
  if (contact.getClientRects().length) placeContact();
});
paintTheme();

// The inline images make every selection independent of the current connection.
// Keep the same view visible while the browser decodes the full-size capture.
const shots = [...document.querySelectorAll('[data-quick]')];
const tabs = [...document.querySelectorAll('[data-view]')];
const connection = navigator.connection;
const conserveData = connection?.saveData || /2g/.test(connection?.effectiveType);
const standard = url => url.replace('screens/', 'screens/standard/');
const source = name => './screens/' + name + '-' + root.dataset.theme + '.webp';
const suitedToDisplay = url => {
  const width = $('#demo').clientWidth * (window.devicePixelRatio || 1);
  return conserveData || width <= 1600 ? standard(url) : url;
};

let generation = 0;
let warmTimer;
let renderTimer;
const warmed = new Map();
function warm(url) {
  if (warmed.has(url)) return warmed.get(url);
  const image = new Image();
  image.fetchPriority = 'low';
  image.decoding = 'async';
  warmed.set(url, image);
  image.onerror = () => warmed.delete(url);
  image.src = url;
  return image;
}

// Fetch one light file at a time in the background and stop on a theme change.
function warmOthers(active, version) {
  if (conserveData || document.hidden || generation !== version) return;
  const other = tabs.find(tab => {
    const name = tab.dataset.view;
    return name !== active && !warmed.has(standard(source(name)));
  });
  if (!other) return;
  const next = warm(standard(source(other.dataset.view)));
  next.addEventListener('load', () => warmOthers(active, version), {once:true});
}

function render(preview, name, url) {
  const target = suitedToDisplay(url);
  if (preview.getAttribute('src') === target && preview.classList.contains('ready')) return;
  const version = ++generation;
  clearTimeout(renderTimer);
  clearTimeout(warmTimer);
  shots.forEach(shot => { shot.hidden = shot.dataset.quick !== name; });
  preview.classList.remove('ready');

  const small = standard(url);
  const warmedShot = warmed.get(small);
  const isWarm = warmedShot?.complete && warmedShot.naturalWidth;
  async function load(src) {
    // Decode off-screen. A late response must never replace a newer selection.
    const image = new Image();
    image.fetchPriority = 'high';
    image.src = src;
    try {
      await image.decode();
    } catch {
      if (version === generation && src !== small && !isWarm) return load(small);
      return;
    }
    if (version !== generation) return;
    preview.src = src;
    preview.classList.add('ready');
    if (src === small && target !== small && isWarm) {
      renderTimer = setTimeout(() => load(target), 160);
    } else {
      warmTimer = setTimeout(() => warmOthers(name, version), 150);
    }
  }

  if (isWarm) load(small);
  else if (version === 1) load(target);
  else renderTimer = setTimeout(() => load(target), 60);
}

if (!conserveData) {
  for (const tab of tabs) {
    tab.addEventListener('pointerenter', () => {
      if (tab.getAttribute('aria-pressed') !== 'true') warm(standard(source(tab.dataset.view)));
    });
  }
}
mountScreens('Tidex', render);

// The question and the matching close-up use the same index and screenshot set.
const questions = [...document.querySelectorAll('.question button')];
const excerpts = [...document.querySelectorAll('.excerpt')];
function showExcerpt() {
  const image = $('.excerpt:not([hidden]) img');
  const src = suitedToDisplay(source(image.dataset.screen));
  if (image.getAttribute('src') !== src) {
    const fallback = shots.find(shot => shot.dataset.quick === image.dataset.screen && shot.classList.contains(root.dataset.theme));
    image.onerror = () => {
      image.onerror = null;
      image.src = fallback.src;
    };
    image.src = src;
  }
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

const header = $('header');
function updateHeader() {
  header.classList.toggle('stuck', window.scrollY > 2);
}
window.addEventListener('scroll', updateHeader, {passive:true});
updateHeader();
