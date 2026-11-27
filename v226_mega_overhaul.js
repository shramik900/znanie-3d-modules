(function(){
  if (window.__v226Overhaul) return;
  window.__v226Overhaul = true;

  const css = document.createElement('style');
  css.textContent = `
    body {
      padding-top: 32px !important;
    }
    #v224_top_red_bar {
      height: 30px !important;
      padding: 0 6px !important;
      gap: 6px !important;
    }
    #v224_menu_burger {
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
      color: #ffffff !important;
      width: 34px !important;
      height: 30px !important;
      font-size: 19px !important;
    }
    #v224_hdr_title {
      font-size: 12px !important;
      line-height: 1 !important;
    }
    #kid_sync_pill, #v217_drag_nb, #v81_notebook_overlay_btn {
      display: none !important;
    }
    .v226_top_icons {
      margin-left: auto;
      display: flex;
      flex-direction: row-reverse;
      align-items: center;
      gap: 4px;
    }
    .v226_ico_btn {
      width: 26px;
      height: 26px;
      border-radius: 7px;
      border: 1px solid rgba(255,255,255,0.28);
      background: rgba(15,23,42,0.55);
      color: #fff;
      font-size: 13px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      cursor: pointer;
    }
    .v226_fullscreen_quiz {
      position: fixed !important;
      top: 30px !important;
      left: 0 !important;
      right: 0 !important;
      bottom: 0 !important;
      width: 100vw !important;
      max-width: 100vw !important;
      height: calc(100vh - 30px) !important;
      max-height: calc(100vh - 30px) !important;
      margin: 0 !important;
      border-radius: 0 !important;
      overflow-y: auto !important;
      z-index: 9995 !important;
      box-sizing: border-box !important;
    }
  `;
  (document.head || document.documentElement).appendChild(css);
})();
(function(){
  document.addEventListener('click', ev => {
    const btn = ev.target.closest('button');
    if (!btn) return;
    if (/50\s*\/\s*50/i.test(btn.textContent || '')) {
      if (btn.dataset.v226Used === '1') return;
      btn.dataset.v226Used = '1';
      btn.style.opacity = '0.5';

      const container = btn.closest('div[style*="background"]') || document.body;
      const ansBtns = Array.from(container.querySelectorAll('button')).filter(b => {
        const t = (b.textContent || '').trim();
        return b !== btn && b.offsetParent && b.clientHeight >= 38 && b.clientHeight <= 75 && !/Прослушать|Черновик|50\/50|Выйти|Проверить/i.test(t);
      });

      if (ansBtns.length >= 4) {
        let okIdx = ansBtns.findIndex(b => b.dataset.correct === '1' || b.dataset.ok === 'true' || /true/i.test(b.getAttribute('onclick') || ''));
        if (okIdx === -1 && window.__currentCorrectAnswer) {
          okIdx = ansBtns.findIndex(b => (b.textContent || '').trim() === String(window.__currentCorrectAnswer).trim());
        }
        if (okIdx === -1) okIdx = 0;

        let hiddenCount = 0;
        for (let i = 0; i < ansBtns.length; i++) {
          if (i !== okIdx && hiddenCount < 2) {
            ansBtns[i].style.setProperty('opacity', '0.18', 'important');
            ansBtns[i].style.setProperty('pointer-events', 'none', 'important');
            ansBtns[i].style.setProperty('text-decoration', 'line-through', 'important');
            hiddenCount++;
          }
        }
      }
    }
  }, true);

  window.v226OpenLiveCamera = function() { const fi = document.createElement('input'); fi.type = 'file'; fi.accept = 'image/*'; fi.capture = 'environment'; fi.onchange = () => { if (fi.files && fi.files.length) alert('✅ Фото ДЗ прикреплено!'); }; fi.click(); return; const fi = document.createElement('input'); fi.type = 'file'; fi.accept = 'image/*'; fi.capture = 'environment'; fi.onchange = () => { if (fi.files && fi.files.length) alert('✅ Фото ДЗ прикреплено!'); }; fi.click(); return;
    let camOv = document.getElementById('v226_cam_ov');
    if (!camOv) {
      camOv = document.createElement('div');
      camOv.id = 'v226_cam_ov';
      camOv.style.cssText = 'position:fixed;inset:0;z-index:9999999;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:16px;';
      document.body.appendChild(camOv);
    }
    camOv.style.display = 'flex';
    camOv.innerHTML = `
      <div style="width:100%;display:flex;justify-content:space-between;align-items:center;color:#fff;font-family:sans-serif;">
        <b>📸 Камера Фото-ДЗ</b>
        <button type="button" id="v226_cam_close" style="background:#ef4444;color:#fff;border:none;border-radius:50%;width:34px;height:34px;font-weight:900;">✕</button>
      </div>
      <video id="v226_cam_vid" autoplay playsinline style="width:100%;max-height:72vh;border-radius:16px;background:#111;object-fit:cover;"></video>
      <div style="display:flex;gap:12px;width:100%;">
        <button type="button" id="v226_cam_snap" style="flex:1;padding:14px;border-radius:14px;border:none;background:#10b981;color:#fff;font-weight:900;font-size:15px;">📸 Сделать снимок</button>
      </div>
    `;

    let streamRef = null;
    const stopCam = () => {
      if (streamRef) streamRef.getTracks().forEach(t => t.stop());
      camOv.style.display = 'none';
    };
    document.getElementById('v226_cam_close').onclick = stopCam;

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false })
        .then(st => {
          streamRef = st;
          const v = document.getElementById('v226_cam_vid');
          if (v) v.srcObject = st;
        })
        .catch(() => {
          stopCam();
          const fInp = document.createElement('input');
          fInp.type = 'file'; fInp.accept = 'image/*'; fInp.capture = 'environment';
          fInp.click();
        });
    }

    document.getElementById('v226_cam_snap').onclick = () => {
      const v = document.getElementById('v226_cam_vid');
      if (v && v.videoWidth) {
        const c = document.createElement('canvas');
        c.width = v.videoWidth; c.height = v.videoHeight;
        c.getContext('2d').drawImage(v, 0, 0);
        localStorage.setItem('z3d_last_hw_photo', c.toDataURL('image/jpeg', 0.85));
        stopCam();
        alert('✅ Фото домашнего задания успешно снято и прикреплено!');
      } else {
        stopCam();
      }
    };
  };

  const CARDS_POOL = [
    { q: 'Чему равно произведение 15 × 4?', a: ['60', '45', '50', '70'], ok: 0 },
    { q: 'Найди периметр квадрата со стороной 9 см:', a: ['36 см', '81 см', '18 см', '27 см'], ok: 0 },
    { q: 'Сколько падежей в русском языке?', a: ['6 падежей', '5 падежей', '7 падежей', '4 падежа'], ok: 0 },
    { q: 'Какая планета Солнечной системы самая большая?', a: ['Юпитер', 'Сатурн', 'Земля', 'Марс'], ok: 0 },
    { q: 'Реши уравнение: x + 47 = 100', a: ['53', '63', '43', '147'], ok: 0 },
    { q: 'Как переводится английское слово «Knowledge»?', a: ['Знание', 'Книга', 'Школа', 'Победа'], ok: 0 },
    { q: 'Самое глубокое озеро на Земле:', a: ['Байкал', 'Ладожское', 'Онежское', 'Каспийское'], ok: 0 },
    { q: 'Вычисли: 144 : 12 + 28', a: ['40', '36', '42', '38'], ok: 0 }
  ];

  window.v34OpenCardsTrainer = function() {
    const deck = CARDS_POOL.slice().sort(() => Math.random() - 0.5).slice(0, 6);
    let idx = 0, score = 0;
    function renderCard() {
      const item = deck[idx];
      window.__currentCorrectAnswer = item.a[item.ok];
      const opts = item.a.map((t, i) => ({ t, isOk: i === item.ok })).sort(() => Math.random() - 0.5);
      const btns = opts.map(o => `<button type="button" data-ok="${o.isOk}" onclick="v226AnsCard(${o.isOk})" style="width:100%;padding:13px;border-radius:14px;border:1px solid #38bdf8;background:#1e3a8a;color:#fff;font-weight:800;font-size:14px;text-align:left;">${o.t}</button>`).join('');
      v11Modal(`<div style="background:#090d16;border:2px solid #38bdf8;border-radius:24px;padding:18px;max-width:355px;width:100%;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <b style="font-size:15px;color:#38bdf8;">🃏 Карточка ${idx + 1} из ${deck.length}</b>
          <button type="button" onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;font-weight:900;">✕</button>
        </div>
        <div style="font-size:15px;font-weight:800;margin-bottom:14px;">${item.q}</div>
        <div style="display:flex;flex-direction:column;gap:8px;">${btns}</div>
      </div>`);
    }
    window.v226AnsCard = function(ok) {
      if (ok) score++;
      idx++;
      if (idx < deck.length) renderCard();
      else v11Modal(`<div style="background:#090d16;border:2px solid #10b981;border-radius:24px;padding:20px;max-width:340px;width:100%;text-align:center;">
        <div style="font-size:46px;">⭐</div><b style="font-size:18px;color:#6ee7b7;">Все 6 уникальных карточек пройдены!</b>
        <div style="margin:10px 0;">Верно: <b>${score} из ${deck.length}</b></div>
        <button type="button" onclick="v11Close()" style="width:100%;padding:12px;border-radius:14px;border:none;background:#10b981;color:#fff;font-weight:900;">Готово</button>
      </div>`);
    };
    renderCard();
  };
})();
(function(){
  setInterval(() => {
    const bar = document.getElementById('v224_top_red_bar');
    if (bar && !document.getElementById('v226_icons_box')) {
      const box = document.createElement('div');
      box.id = 'v226_icons_box';
      box.className = 'v226_top_icons';
      box.innerHTML = `
        <button type="button" class="v226_ico_btn" title="Шлюз и код" onclick="if(window.kidOpenSyncModal)kidOpenSyncModal();else{var p=document.getElementById('kid_sync_pill');if(p)p.click();}">🟢</button>
        <button type="button" class="v226_ico_btn" title="Чат" onclick="if(window.v209OpenFamilyChat)v209OpenFamilyChat();">💬</button>
        <button type="button" class="v226_ico_btn" title="Эверест" onclick="if(window.v63OpenOlympHub)v63OpenOlympHub();">⛰️</button>
        <button type="button" class="v226_ico_btn" title="Блокнот" onclick="if(window.v80OpenNotebook)v80OpenNotebook();else if(window.v200OpenChildNotebook)v200OpenChildNotebook();">📒</button>
      `;
      bar.appendChild(box);
    }

    Array.from(document.querySelectorAll('button')).forEach(b => {
      if (b.closest('#v224_top_red_bar')) return;
      const t = (b.textContent || '').trim();
      const r = b.getBoundingClientRect();
      if (r.top > 400 && (/^💬?\s*Чат/i.test(t) || /^⛰️?\s*Эверест/i.test(t))) {
        b.style.setProperty('display', 'none', 'important');
      }
      if (/Рюкзак|Диктант/i.test(t) && b.clientHeight < 85) {
        b.style.setProperty('display', 'none', 'important');
      }
      if (/Фото-ДЗ/i.test(t) && !b.dataset.v226Cam) {
        b.dataset.v226Cam = '1';
        b.onclick = ev => { ev.stopImmediatePropagation(); ev.preventDefault(); window.v226OpenLiveCamera(); };
      }
    });

    const exitBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /Выйти/i.test((b.textContent || '').trim()));
    if (exitBtn) {
      const quizCard = exitBtn.closest('div[style*="border-radius"]') || exitBtn.parentElement.parentElement;
      if (quizCard && !quizCard.classList.contains('v226_fullscreen_quiz')) {
        quizCard.classList.add('v226_fullscreen_quiz');
      }

      Array.from(document.querySelectorAll('div')).forEach(d => {
        if (d.offsetParent && /Учебное 3D-задание/i.test((d.textContent || '').trim()) && d.clientHeight > 40 && d.clientHeight < 140) {
          d.style.setProperty('display', 'none', 'important');
        }
      });

      const listenBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /Прослушать задание/i.test(b.textContent || ''));
      const halfBtn = Array.from(document.querySelectorAll('button')).find(b => b.offsetParent && /50\s*\/\s*50/i.test(b.textContent || ''));
      if (listenBtn && halfBtn && listenBtn.parentElement !== halfBtn.parentElement) {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;gap:6px;width:100%;margin:6px 0;';
        listenBtn.parentElement.insertBefore(row, listenBtn);
        listenBtn.style.flex = '1';
        halfBtn.style.flex = '1';
        halfBtn.textContent = '💡 50/50';
        row.appendChild(listenBtn);
        row.appendChild(halfBtn);
      }
    }
  }, 220);
})();
