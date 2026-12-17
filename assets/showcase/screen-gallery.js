// Product pages use matching pairs of light and dark screenshots.
export function mountScreens(product, render) {
  const root = document.documentElement;
  const tabs = [...document.querySelectorAll('[data-view]')];
  const captions = document.querySelectorAll('[data-caption]');
  const preview = document.getElementById('preview');
  const stage = preview.parentElement;
  const t = (zh,en) => root.lang === 'en' ? en : zh;
  let selected = 0;

  function select(index) {
    selected = (index + tabs.length) % tabs.length;
    const next = tabs[selected];
    const name = next.dataset.view;
    const url = './screens/' + name + '-' + root.dataset.theme + '.webp';
    tabs.forEach(tab => tab.setAttribute('aria-pressed', String(tab === next)));
    captions.forEach(caption => { caption.hidden = caption.dataset.caption !== name; });
    next.parentElement.setAttribute('aria-label', t('选择界面','Choose a view'));
    if (render) render(preview, name, url);
    else if (preview.getAttribute('src') !== url) preview.src = url;
    preview.alt = product + ' · ' + (next.querySelector('.full') || next).textContent + t('（模拟数据）',' (simulated data)');
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      event.preventDefault();
      if (event.key === 'Home') select(0);
      else if (event.key === 'End') select(tabs.length - 1);
      else select(i + (event.key === 'ArrowRight' ? 1 : -1));
      tabs[selected].focus({preventScroll:true});
    });
  });

  let start;
  stage.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  stage.addEventListener('touchend', e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > Math.max(46, Math.abs(dy) * 1.5)) select(selected + (dx < 0 ? 1 : -1));
  }, {passive:true});
  stage.addEventListener('touchcancel', () => { start = null; });

  // Both themes and language can change without moving to the first preview.
  const observer = new MutationObserver(() => select(selected));
  observer.observe(root, {attributes:true, attributeFilter:['data-theme','lang']});
  select(0);
}
