(function(){
  if (window.__v92ParentMulti) return;
  window.__v92ParentMulti = true;

  setInterval(() => {
    const hub = document.getElementById('v71_parent_hub');
    if (!hub) return;

    const lbl = Array.from(hub.querySelectorAll('div')).find(d => /1\.\s*Выберите классы для ребёнка/i.test(d.textContent || '') && d.children.length <= 1);
    if (lbl) {
      let tag = document.getElementById('v92_p_multi_tag');
      if (!tag) {
        lbl.style.display = 'flex';
        lbl.style.justifyContent = 'space-between';
        lbl.style.alignItems = 'center';
        tag = document.createElement('span');
        tag.id = 'v92_p_multi_tag';
        tag.textContent = 'Мультивыбор';
        tag.style.cssText = 'padding:2px 8px;border-radius:8px;font-size:11px;font-weight:900;transition:all 0.2s;';
        lbl.appendChild(tag);
      }
      const cnt = window.__v71PGr ? window.__v71PGr.size : 1;
      const isMulti = cnt > 1;
      tag.style.background = isMulti ? '#10b981' : '#334155';
      tag.style.color = '#ffffff';
      tag.style.boxShadow = isMulti ? '0 0 10px #10b981' : 'none';
    }
  }, 220);
})();
