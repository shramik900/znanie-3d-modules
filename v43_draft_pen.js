(function(){
  if (window.__v43Loaded) return;
  window.__v43Loaded = true;

  // 1. Рабочая ручка в Черновике (на весь экран) + калькулятор + подсказка Гриши
  setInterval(() => {
    const minBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /свернуть/i.test(b.textContent || ''));
    if (!minBtn) return;

    const cnv = document.querySelector('canvas');
    if (cnv && !cnv.dataset.v43Pen) {
      cnv.dataset.v43Pen = '1';
      const r = cnv.getBoundingClientRect();
      if (r.width > 40 && r.height > 40) {
        cnv.width = Math.round(r.width);
        cnv.height = Math.round(r.height);
      }
      cnv.style.touchAction = 'none';
      const ctx = cnv.getContext('2d');
      let draw = false, col = '#1d4ed8', erase = false;

      Array.from(document.querySelectorAll('button')).forEach(btn => {
        const bg = (btn.style.backgroundColor || getComputedStyle(btn).backgroundColor || '').replace(/\s+/g,'');
        const txt = (btn.textContent || '').trim();
        if (/ластик/i.test(txt)) btn.addEventListener('click', () => { erase = true; });
        else if (/очистить/i.test(txt)) btn.addEventListener('click', () => { ctx.clearRect(0, 0, cnv.width, cnv.height); });
        else if (btn.clientWidth > 15 && btn.clientWidth < 55 && btn.clientHeight > 15 && btn.clientHeight < 55) {
          btn.addEventListener('click', () => {
            erase = false;
            if (bg.includes('220,38') || bg.includes('239,68') || bg.includes('185,28')) col = '#dc2626';
            else if (bg.includes('22,163') || bg.includes('16,185') || bg.includes('5,150')) col = '#16a34a';
            else col = '#1d4ed8';
          });
        }
      });

      function xy(e) {
        const b = cnv.getBoundingClientRect();
        const t = (e.touches && e.touches.item(0)) || (e.changedTouches && e.changedTouches.item(0)) || e;
        return { x: (t.clientX - b.left) * (cnv.width / b.width), y: (t.clientY - b.top) * (cnv.height / b.height) };
      }
      cnv.addEventListener('pointerdown', e => { e.preventDefault(); draw = true; const p = xy(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); });
      cnv.addEventListener('pointermove', e => {
        if (!draw) return; e.preventDefault();
        const p = xy(e); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        if (erase) { ctx.globalCompositeOperation = 'destination-out'; ctx.lineWidth = 24; }
        else { ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = col; ctx.lineWidth = 4; }
        ctx.lineTo(p.x, p.y); ctx.stroke();
      });
      cnv.addEventListener('pointerup', () => { draw = false; });
      cnv.addEventListener('touchstart', e => { e.preventDefault(); draw = true; const p = xy(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); }, { passive: false });
      cnv.addEventListener('touchmove', e => {
        if (!draw) return; e.preventDefault();
        const p = xy(e); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        if (erase) { ctx.globalCompositeOperation = 'destination-out'; ctx.lineWidth = 24; }
        else { ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = col; ctx.lineWidth = 4; }
        ctx.lineTo(p.x, p.y); ctx.stroke();
      }, { passive: false });
      cnv.addEventListener('touchend', () => { draw = false; });
    }

    if (!document.getElementById('v43_calc_bar')) {
      const clearBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /очистить/i.test(b.textContent || ''));
      const host = clearBtn ? clearBtn.parentElement : null;
      if (host && host.parentElement) {
        const bar = document.createElement('div');
        bar.id = 'v43_calc_bar';
        bar.style.cssText = 'display:flex;gap:5px;margin:6px 0;padding:6px 8px;background:#0f172a;border-radius:12px;border:1px solid #38bdf8;align-items:center;';
        bar.innerHTML = `
          <button type="button" onclick="v43Hint()" style="padding:6px 8px;background:#f59e0b;color:#fff;border:none;border-radius:8px;font-size:11px;font-weight:800;">💡 Подсказка</button>
          <input id="v43_c_in" placeholder="Считать: (89-9)/8" style="flex:1;min-width:80px;padding:6px 8px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#fff;font-size:12px;"/>
          <button type="button" onclick="v43Eval()" style="padding:6px 10px;background:#10b981;color:#fff;border:none;border-radius:8px;font-size:12px;font-weight:900;">=</button>
        `;
        host.parentElement.insertBefore(bar, host.nextSibling);
      }
    }
  }, 300);

  window.v43Eval = function() {
    const inp = document.getElementById('v43_c_in'); if (!inp) return;
    try {
      const expr = (inp.value || '').replace(/,/g, '.').replace(/\^/g, '**');
      if (!/^[0-9+\-*/().\s]+$/.test(expr)) return;
      inp.value = String(Number(Function('"use strict";return (' + expr + ')')().toFixed(4)));
    } catch (_) {}
  };
  window.v43Hint = function() {
    const t = document.body.innerText || '';
    if (/уравнен/i.test(t)) alert('💡 Перенеси число без x в правую часть с обратным знаком, а затем раздели на число перед x!');
    else if (/log/i.test(t)) alert('💡 Если log_a(b) = c, то b = a^c!');
    else alert('💡 Внимательно прочитай условие и выпиши все числа в черновик.');
  };
})();
(function(){
  // v44.0: Плавный 3D-сплэш на 380 мс при старте, чтобы не было мигания старого интерфейса
  const splash = document.createElement('div');
  splash.style.cssText = 'position:fixed;inset:0;z-index:99999999;background:radial-gradient(circle at 30% 20%,#1e1b4b,#090d16);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-family:sans-serif;transition:opacity 0.25s ease;';
  splash.innerHTML = '<div style="font-size:56px;margin-bottom:10px;">🦖</div><b style="font-size:22px;letter-spacing:0.5px;">Знание 3D</b><div style="font-size:13px;color:#38bdf8;margin-top:4px;">Подготовка школьной программы...</div>';
  document.documentElement.appendChild(splash);
  setTimeout(() => { splash.style.opacity = '0'; setTimeout(() => splash.remove(), 260); }, 380);
})();
