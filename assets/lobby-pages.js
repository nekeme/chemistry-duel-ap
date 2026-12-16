'use strict';
(() => {
  // Keep the original controls and their event handlers in the document.
  function paginate(panel, items, footer) {
    const view = document.createElement('div');
    view.className = 'menu-pages';
    const flow = document.createElement('div');
    flow.className = 'menu-flow';
    view.append(flow);
    panel.insertBefore(view, footer);
    flow.append(...items);
    const nav = document.createElement('nav');
    nav.className = 'menu-pager';
    nav.setAttribute('aria-label', 'ページ切り替え');
    nav.innerHTML = '<button type="button" class="neutral">前へ</button><output></output><button type="button" class="neutral">次へ</button>';
    panel.insertBefore(nav, footer);
    const [prev,next] = nav.querySelectorAll('button');
    const count = nav.querySelector('output');
    let page = 0;
    function update() {
      const width = view.clientWidth;
      if (!width) { page = 0; return; }
      // Measure with the full height first so the pager cannot create its own extra page.
      nav.hidden = true;
      if (flow.scrollWidth > width + 1) nav.hidden = false;
      const pages = Math.max(1, Math.ceil((flow.scrollWidth - 1) / width));
      page = Math.min(page, pages - 1);
      view.scrollLeft = page * width;
      prev.disabled = page === 0;
      next.disabled = page === pages - 1;
      count.textContent = (page + 1) + ' / ' + pages;
    }
    prev.onclick = () => { page = Math.max(0,page-1); update(); };
    next.onclick = () => { page++; update(); };
    view.addEventListener('focusin', e => {
      const width = view.clientWidth;
      if (!width) return;
      const offset = e.target.getBoundingClientRect().left - view.getBoundingClientRect().left + view.scrollLeft;
      page = Math.max(0, Math.floor(offset / width)); update();
    });
    new ResizeObserver(update).observe(panel);
    new MutationObserver(update).observe(flow,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','open','style']});
    panel.classList.add('paged-panel');
    update();
  }
  const setup = document.querySelector('#setup-modal .dialog');
  const modeSettings = document.getElementById('local-mode-settings');
  const modeTitle = document.getElementById('local-mode-title');
  for (const choice of setup.querySelectorAll('[data-mode]')) {
    choice.setAttribute('aria-haspopup','dialog');
    choice.addEventListener('click', () => {
      modeTitle.textContent = choice.querySelector('b').textContent;
      modeSettings.showModal();
    });
  }
  document.getElementById('local-mode-close').onclick = () => modeSettings.close();
  document.getElementById('start-btn').addEventListener('click', () => modeSettings.close(), true);
  for(const id of ['online-modal','add-modal']){
    const panel = document.querySelector('#'+id+' .dialog');
    const footer = panel.lastElementChild;
    const items = Array.from(panel.children).filter(el=>el!==footer && !el.matches('.setup-heading,h2'));
    paginate(panel,items,footer);
  }
  for(const dialog of document.querySelectorAll('.home-reader')){
    const section=dialog.querySelector('.home-section');
    paginate(dialog,[section],null);
  }
})();
