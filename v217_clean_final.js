(function(){
  if (window.__v217Final) return;
  window.__v217Final = true;
  const st = document.createElement('style');
  st.textContent = `#v81_notebook_overlay_btn,#v217_drag_nb{touch-action:none!important;user-select:none!important;}`;
  (document.head || document.documentElement).appendChild(st);
  function bindNb() {
    let btn = document.getElementById('v81_notebook_overlay_btn') || document.getElementById('v217_drag_nb');
    if (!btn) {
      btn = document.createElement('button'); btn.id = 'v217_drag_nb'; btn.type = 'button'; btn.textContent = '📒';
      btn.style.cssText = 'position:fixed;top:14px;right:12px;z-index:999997;width:44px;height:44px;border-radius:50%;border:2px solid #facc15;background:#0f172a;color:#fff;font-size:20px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,0.6);padding:0;';
      document.body.appendChild(btn);
    }
    if (btn.dataset.v217Bound === '1') return;
    btn.dataset.v217Bound = '1';
    try { const p = JSON.parse(localStorage.getItem('z3d_nb_pos')||'null'); if(p&&typeof p.x==='number'){btn.style.setProperty('left',p.x+'px','important');btn.style.setProperty('top',p.y+'px','important');btn.style.setProperty('right','auto','important');} } catch(_){}
    let sx=0,sy=0,ox=0,oy=0,act=false,mv=false;
    const dn=(x,y)=>{const r=btn.getBoundingClientRect();sx=x;sy=y;ox=r.left;oy=r.top;act=true;mv=false;};
    const mvFn=(x,y,e)=>{if(!act)return;const dx=x-sx,dy=y-sy;if(Math.abs(dx)>5||Math.abs(dy)>5)mv=true;if(mv){if(e&&e.cancelable)e.preventDefault();btn.style.setProperty('left',Math.min(Math.max(6,ox+dx),window.innerWidth-50)+'px','important');btn.style.setProperty('top',Math.min(Math.max(6,oy+dy),window.innerHeight-50)+'px','important');btn.style.setProperty('right','auto','important');}};
    const up=()=>{if(!act)return;act=false;if(mv){const r=btn.getBoundingClientRect();localStorage.setItem('z3d_nb_pos',JSON.stringify({x:Math.round(r.left),y:Math.round(r.top)}));btn.dataset.skip='1';setTimeout(()=>delete btn.dataset.skip,250);}else if(btn.id==='v217_drag_nb'){if(window.v200OpenParentNotebook&&document.getElementById('v200_pult_card'))v200OpenParentNotebook();else if(window.v80OpenNotebook)v80OpenNotebook();}};
    btn.addEventListener('touchstart',e=>{if(e.touches)dn(e.touches[0].clientX,e.touches[0].clientY);},{passive:true});
    btn.addEventListener('touchmove',e=>{if(e.touches)mvFn(e.touches[0].clientX,e.touches[0].clientY,e);},{passive:false});
    btn.addEventListener('touchend',up);
    btn.addEventListener('pointerdown',e=>dn(e.clientX,e.clientY));
    btn.addEventListener('pointermove',e=>mvFn(e.clientX,e.clientY,e));
    btn.addEventListener('pointerup',up);
    btn.addEventListener('click',e=>{if(btn.dataset.skip==='1'){e.stopImmediatePropagation();e.preventDefault();}},true);
  }
  setInterval(() => {
    bindNb();
    Array.from(document.querySelectorAll('button,div')).forEach(el => {
      if (el.id==='v81_notebook_overlay_btn'||el.id==='v217_drag_nb'||el.closest('#v11_modal_ov')) return;
      const r = el.getBoundingClientRect();
      if (r.top>=0&&r.top<=90&&r.right>=window.innerWidth-75&&r.width<=68&&r.height<=68&&(/⚙/.test(el.textContent||'')||el.querySelector('svg'))) el.style.setProperty('display','none','important');
    });
    const hub = document.getElementById('v11_hub'), grid = document.getElementById('v100_subjects_grid');
    const hdr = Array.from(document.querySelectorAll('div')).find(d => d.offsetParent && /класс\s*•/i.test((d.textContent||'').trim()) && d.clientHeight>=44 && d.clientHeight<=105);
    if (hdr && hub && hub.parentElement && hdr.nextElementSibling !== hub) hub.parentElement.insertBefore(hdr, hub);
    if (hub && grid && hub.parentElement===grid.parentElement && hub.nextElementSibling !== grid) grid.parentElement.insertBefore(grid, hub.nextSibling);
  }, 240);
})();
