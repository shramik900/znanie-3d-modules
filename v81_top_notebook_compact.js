(function(){
  if (window.__v81Loaded) return;
  window.__v81Loaded = true;

  // 1. Ставим кнопку Блокнота 📒 строго поверх шестерёнки в правом верхнем углу (z-index: 999999)
  setInterval(() => {
    let nb = document.getElementById('v81_notebook_overlay_btn');
    if (!nb) {
      nb = document.createElement('button');
      nb.id = 'v81_notebook_overlay_btn';
      nb.type = 'button';
      nb.textContent = '📒';
      nb.style.cssText = 'position:fixed;top:30px;right:12px;z-index:999999;width:42px;height:42px;border-radius:50%;border:2px solid #facc15;background:linear-gradient(135deg,#1e293b,#0f172a);color:#fff;font-size:20px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.5);cursor:pointer;padding:0;';
      nb.onclick = ev => {
        ev.stopImmediatePropagation();
        ev.preventDefault();
        if (window.v73OpenNotebook) v73OpenNotebook();
      };
      document.body.appendChild(nb);
    }
    // Прячем кнопку блокнота внутри билета, чтобы не перекрывать кнопку "Выйти"
    const inTicket = !!Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /выйти/i.test(b.textContent || ''));
    nb.style.display = inTicket ? 'none' : 'flex';

    // 2. Убираем надпись "Выбери олимпиадный предмет..." / "Выбери олимпиаду..." под красной шапкой
    Array.from(document.querySelectorAll('div, p, h1, h2, h3, span')).forEach(el => {
      if (!el.offsetParent || el.children.length > 0) return;
      const t = (el.textContent || '').trim();
      if (/^Выбери (олимпиадный предмет|олимпиаду|предмет)/i.test(t)) {
        el.style.display = 'none';
      }
    });

    // 3. Делаем верхние карточки компактнее, чтобы плитки и предметы поднялись выше
    const hub = document.getElementById('v11_hub');
    if (hub) {
      hub.style.marginTop = '4px';
      hub.style.marginBottom = '6px';
      hub.style.gap = '6px';
      Array.from(hub.children).forEach(tile => {
        tile.style.padding = '10px 8px';
      });
    }
    Array.from(document.querySelectorAll('div')).forEach(d => {
      if (!d.offsetParent || d.id === 'v11_hub' || d.contains(hub)) return;
      const t = (d.textContent || '').trim();
      if (/^(Привет! Я Гриша|🎯?\s*Цель дня)/i.test(t) && d.clientHeight < 110) {
        d.style.marginTop = '4px';
        d.style.marginBottom = '4px';
        d.style.paddingTop = '7px';
        d.style.paddingBottom = '7px';
      }
    });
  }, 220);
})();
