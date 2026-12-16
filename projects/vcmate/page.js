import {mountScreens} from '/assets/showcase/screen-gallery.js';

mountScreens('VCmate');

// Set this to the public release URL once downloads are available.
const releaseURL = '';
const distribution = document.querySelector('.distribution');
const button = distribution.querySelector('.access');
const message = document.getElementById('availability');

if (releaseURL.startsWith('https://github.com/')) {
  const link = document.createElement('a');
  link.href = releaseURL;
  link.className = 'access';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.append(button.querySelector('svg'), button.querySelector('span'));
  distribution.replaceChildren(link);
} else {
  const setOpen = open => {
    if (message.hidden === !open) return;
    if (open) button.focus({preventScroll:true});
    message.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  };
  function label() {
    const text = document.documentElement.lang === 'en' ? 'GitHub download coming soon' : 'GitHub 下载即将开放';
    button.title = text;
    button.setAttribute('aria-label', text);
  }
  label();
  document.addEventListener('project-language', label);
  button.addEventListener('click', () => setOpen(message.hidden));
  document.addEventListener('click', event => {
    if (!distribution.contains(event.target)) setOpen(false);
  });
  distribution.addEventListener('focusout', event => {
    if (!distribution.contains(event.relatedTarget)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (!message.hidden && event.key === 'Escape') {
      setOpen(false);
      button.focus();
    }
  });
}
