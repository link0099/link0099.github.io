(() => {
  const tablist = document.querySelector('[data-tabs]');
  const panels = document.querySelector('[data-panels]');
  if (!tablist || !panels) return;

  const tabs = Array.from(tablist.querySelectorAll('a'));
  const paneFor = tab => document.getElementById(tab.hash.slice(1));
  const initialTab = tabs.find(tab => tab.hash === location.hash) || tabs[0];
  tablist.setAttribute('role', 'tablist');
  for (const tab of tabs) {
    const pane = paneFor(tab);
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', pane.id);
    pane.setAttribute('role', 'tabpanel');
    pane.setAttribute('aria-labelledby', tab.id);
    pane.tabIndex = 0;
  }

  function select(tab, focus = false) {
    for (const item of tabs) {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      paneFor(item).hidden = !active;
    }
    if (focus) tab.focus();
  }

  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener('click', event => {
      event.preventDefault();
      select(tab);
      history.replaceState(null, '', tab.hash);
    });
    tab.addEventListener('keydown', event => {
      const offset = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      const next = event.key === 'Home' ? tabs[0]
        : event.key === 'End' ? tabs[tabs.length - 1]
        : offset ? tabs[(index + offset + tabs.length) % tabs.length] : null;
      if (next) {
        event.preventDefault();
        select(next, true);
      } else if (event.key === ' ') {
        event.preventDefault();
        tab.click();
      }
    });
  }

  addEventListener('hashchange', () => {
    const match = tabs.find(tab => tab.hash === location.hash);
    if (match) select(match);
  });
  select(initialTab);
})();
