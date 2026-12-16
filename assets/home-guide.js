'use strict';
(() => {
  for(const button of document.querySelectorAll('.home-bar button[aria-controls]')){
    const dialog=document.getElementById(button.getAttribute('aria-controls'));
    button.addEventListener('click',()=>{
      dialog.showModal();
      dialog.scrollTop=0;
    });
  }
  const grid=document.getElementById('home-photo-grid');
  const more=document.getElementById('more-home-photos');
  const subjects=Object.keys(USE_PHOTO_MAP);
  const first=['ポリスチレン','PET','フェノール樹脂','アラミド繊維','メチルオレンジ酸型','陽イオン交換樹脂'];
  const primary=first.map(usePhotoEntry);
  const rest=subjects.filter(n=>!first.includes(n)).map(usePhotoEntry);
  const local=[...primary,...HOME_SPECIMENS,...rest].filter(e=>e?.asset.embedded);
  let shown=0;
  function appendPhotos(){
    for(const e of local.slice(shown,shown+9)){
      const {asset:a,name}=e,figure=document.createElement('figure');
      figure.innerHTML=`<img loading="lazy" decoding="async" width="280" height="170" src="${escapeHTML(a.embedded)}" alt="${escapeHTML(e.label)}"><figcaption><strong>${escapeHTML(e.label)}</strong><small>${escapeHTML(name)} · ${escapeHTML(e.kind)}</small><details><summary>写真の説明と出典</summary><p>${escapeHTML(e.note)}</p><a target="_blank" rel="noopener" href="${escapeHTML(a.page)}">${escapeHTML(a.file)}</a><br>${escapeHTML(a.author)} · <a target="_blank" rel="noopener" href="${escapeHTML(a.licenseUrl)}">${escapeHTML(a.license)}</a><p>${escapeHTML(a.modification||'縮小表示')} 一覧では枠に合わせて表示。</p></details></figcaption>`;
      grid.append(figure);shown++;
    }
    more.hidden=shown>=local.length;
    more.textContent=`写真をもっと見る（${shown} / ${local.length}枚）`;
  }
  more.addEventListener('click',appendPhotos);
  appendPhotos();
})();
