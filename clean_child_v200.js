(function(){
  if (window.__v201ChildFx) return;
  window.__v201ChildFx = true;

  // 1. Современные плавные анимации (CSS keyframes без нагрузки на процессор)
  const fxCss = document.createElement('style');
  fxCss.textContent = `
    @keyframes v201Float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
    @keyframes v201PulseGlow { 0%,100%{box-shadow:0 0 12px rgba(56,189,248,0.35)} 50%{box-shadow:0 0 22px rgba(16,185,129,0.65)} }
    @keyframes v201PopIn { from{opacity:0;transform:scale(0.88)} to{opacity:1;transform:scale(1)} }
    .v201_glass_card {
      backdrop-filter: blur(10px) !important;
      transition: transform 0.16s ease, box-shadow 0.2s ease !important;
    }
    .v201_glass_card:active { transform: scale(0.96) !important; }
    .v201_dino_float { display:inline-block; animation: v201Float 2.8s ease-in-out infinite; }
  `;
  (document.head || document.documentElement).appendChild(fxCss);

  // 2. Анимационный салют/конфетти при победе или подарке от родителей
  window.v201LaunchConfetti = function(emojiList) {
    const icons = emojiList || Array.of('🎉', '⭐', '🪙', '🚀', '🏆', '✨');
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9999999;overflow:hidden;';
    document.body.appendChild(wrap);
    for (let i = 0; i < 28; i++) {
      const p = document.createElement('div');
      p.textContent = icons.at(i % icons.length);
      const left = Math.random() * 94 + 3;
      const dur = (1.4 + Math.random() * 1.1).toFixed(2);
      const size = Math.round(18 + Math.random() * 14);
      p.style.cssText = `position:absolute;top:-30px;left:${left}%;font-size:${size}px;transition:transform ${dur}s cubic-bezier(.2,.8,.3,1),opacity ${dur}s ease;`;
      wrap.appendChild(p);
      requestAnimationFrame(() => {
        p.style.transform = `translateY(${window.innerHeight + 60}px) rotate(${Math.round(Math.random()*540 - 270)}deg)`;
        p.style.opacity = '0';
      });
    }
    setTimeout(() => wrap.remove(), 2600);
  };

  // Запускаем салют при каждом нажатии на правильный ответ или получении подарка
  document.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (/правильно|верно|молодец|супер|получить/i.test(btn.textContent || '')) {
      window.v201LaunchConfetti();
    }
  }, true);
})();


(function(){
  const killSp = () => { const sp = document.getElementById('v200_splash'); if (sp) sp.remove(); };
  setTimeout(killSp, 450);
  window.addEventListener('DOMContentLoaded', () => setTimeout(killSp, 250));
})();
(function(){
  if (window.__v203ChildFix) return;
  window.__v203ChildFix = true;

  // 1. Автоматически пропускаем экран "Вход в кабинет ученика", если он появляется при чистом старте
  setInterval(() => {
    const loginBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /Войти и восстановить данные/i.test(b.textContent || ''));
    if (loginBtn) {
      const inp = document.querySelector('input[placeholder*="логин" i]');
      if (inp && !inp.value) inp.value = 'Ученик';
      loginBtn.click();
    }

    // 2. Скрываем серую/синюю шестерёнку справа вверху (любой SVG в правом верхнем углу)
    Array.from(document.querySelectorAll('button, div')).forEach(el => {
      if (el.id === 'v200_nb_btn' || el.closest('#v200_nb_ov')) return;
      const r = el.getBoundingClientRect();
      if (r.top >= 0 && r.top <= 90 && r.right >= window.innerWidth - 75 && r.width >= 26 && r.width <= 68 && r.height >= 26 && r.height <= 68) {
        if (/⚙/.test(el.textContent || '') || el.querySelector('svg')) {
          el.style.setProperty('display', 'none', 'important');
        }
      }
    });

    // 3. Выстраиваем кнопки Чат и Эверест столбиком справа над плашкой кода
    const chatBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /^💬?\s*Чат/i.test((b.textContent || '').trim()) && b.getBoundingClientRect().top > 450);
    const everBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /Эверест/i.test((b.textContent || '').trim()) && b.getBoundingClientRect().top > 450);
    if (chatBtn) {
      chatBtn.style.cssText = 'position:fixed!important;right:10px!important;bottom:102px!important;left:auto!important;transform:none!important;width:108px!important;z-index:99990!important;padding:9px 10px!important;border-radius:99px!important;background:#2563eb!important;color:#fff!important;font-weight:900!important;font-size:12px!important;border:none!important;';
    }
    if (everBtn) {
      everBtn.style.cssText = 'position:fixed!important;right:10px!important;bottom:58px!important;left:auto!important;transform:none!important;width:108px!important;z-index:99990!important;padding:9px 10px!important;border-radius:99px!important;background:#f59e0b!important;color:#fff!important;font-weight:900!important;font-size:12px!important;border:none!important;';
    }
  }, 250);
})();
(function(){
  if (window.__v204ChildYellow) return;
  window.__v204ChildYellow = true;

  // Красим все 5 программ обучения в боковом меню в единый объёмный ЖЁЛТЫЙ цвет (как и остальные пункты)
  setInterval(() => {
    Array.from(document.querySelectorAll('button')).forEach(btn => {
      if (!btn.offsetParent) return;
      const t = (btn.textContent || '').trim();
      if (/^(📘|⛰️|🌐|⚡|📚)?\s*(Школьная программа|Олимпиада\s*\(РТ\)|Экзамен:\s*По всем|Экзамен:\s*По предмету|Блиц-турнир)/i.test(t) && btn.clientHeight < 90) {
        const isSel = /✓/.test(t);
        if (!isSel) {
          btn.style.setProperty('background', 'linear-gradient(180deg,#facc15,#eab308)', 'important');
          btn.style.setProperty('color', '#1e1b08', 'important');
          btn.style.setProperty('border', '1px solid #fef08a', 'important');
          btn.style.setProperty('box-shadow', '0 4px 0 #ca8a04', 'important');
        }
      }
    });
  }, 250);
})();
