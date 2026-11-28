window.Z3D_ICONS = {
  dino: `<svg viewBox="0 0 64 64" width="1em" height="1em" style="vertical-align:-0.18em"><defs><linearGradient id="g_d" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#34d399"/><stop offset="100%" stop-color="#059669"/></linearGradient><linearGradient id="g_t" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#d97706"/></linearGradient></defs><circle cx="32" cy="34" r="24" fill="url(#g_d)"/><ellipse cx="25" cy="24" rx="10" ry="6" fill="#fff" opacity="0.28"/><path d="M18 16 Q32 8 46 16 L43 22 Q32 17 21 22 Z" fill="url(#g_t)"/><circle cx="25" cy="31" r="3.5" fill="#0f172a"/><circle cx="39" cy="31" r="3.5" fill="#0f172a"/><circle cx="26" cy="30" r="1.3" fill="#fff"/><circle cx="40" cy="30" r="1.3" fill="#fff"/><path d="M25 41 Q32 47 39 41" stroke="#064e3b" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  chest: `<svg viewBox="0 0 64 64" width="1em" height="1em" style="vertical-align:-0.18em"><defs><linearGradient id="g_c" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/></linearGradient></defs><rect x="10" y="20" width="44" height="32" rx="8" fill="url(#g_c)"/><rect x="10" y="28" width="44" height="6" fill="#fde047"/><rect x="27" y="24" width="10" height="14" rx="3" fill="#fef08a"/><circle cx="32" cy="31" r="2.5" fill="#92400e"/></svg>`,
  quest: `<svg viewBox="0 0 64 64" width="1em" height="1em" style="vertical-align:-0.18em"><defs><radialGradient id="g_q" cx="35%" cy="35%" r="65%"><stop offset="0%" stop-color="#f43f5e"/><stop offset="100%" stop-color="#9f1239"/></radialGradient></defs><circle cx="32" cy="32" r="26" fill="url(#g_q)"/><circle cx="32" cy="32" r="17" fill="#fff"/><circle cx="32" cy="32" r="9" fill="#ef4444"/><circle cx="24" cy="22" r="4" fill="#fff" opacity="0.45"/></svg>`,
  shield: `<svg viewBox="0 0 64 64" width="1em" height="1em" style="vertical-align:-0.18em"><defs><linearGradient id="g_s" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient></defs><path d="M32 6 L54 15 V31 C54 46 44 55 32 60 C20 55 10 46 10 31 V15 Z" fill="url(#g_s)"/><path d="M23 32 L29 38 L42 25" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  chat: `<svg viewBox="0 0 64 64" width="1em" height="1em" style="vertical-align:-0.18em"><defs><linearGradient id="g_m" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#2563eb"/></linearGradient></defs><rect x="8" y="10" width="48" height="38" rx="14" fill="url(#g_m)"/><path d="M18 48 L12 56 L28 48 Z" fill="#2563eb"/><circle cx="23" cy="29" r="3.5" fill="#fff"/><circle cx="32" cy="29" r="3.5" fill="#fff"/><circle cx="41" cy="29" r="3.5" fill="#fff"/></svg>`,
  coin: `<svg viewBox="0 0 64 64" width="1em" height="1em" style="vertical-align:-0.18em"><defs><radialGradient id="g_cn" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fef08a"/><stop offset="60%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/></radialGradient></defs><circle cx="32" cy="32" r="25" fill="url(#g_cn)" stroke="#fde047" stroke-width="3"/><text x="32" y="40" text-anchor="middle" font-size="24" font-weight="900" fill="#78350f">★</text></svg>`
};
window.beautifyIcons = function(root) {
  const el = root || document.body; if (!el) return;
  const map = { '🦖': Z3D_ICONS.dino, '🎁': Z3D_ICONS.chest, '🎯': Z3D_ICONS.quest, '🛡️': Z3D_ICONS.shield, '💬': Z3D_ICONS.chat, '🪙': Z3D_ICONS.coin };
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
  const nodes = []; let n;
  while ((n = walker.nextNode())) {
    if (n.parentElement && !['SCRIPT','STYLE','TEXTAREA','INPUT'].includes(n.parentElement.tagName)) {
      for (const k in map) { if (n.nodeValue && n.nodeValue.indexOf(k) >= 0) { nodes.push(n); break; } }
    }
  }
  nodes.forEach(tn => {
    let html = tn.nodeValue.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    for (const k in map) html = html.split(k).join(map[k]);
    const sp = document.createElement('span'); sp.innerHTML = html;
    tn.parentNode.replaceChild(sp, tn);
  });
};
setInterval(() => beautifyIcons(document.body), 1200);

window.makePipDraggable = function(id) {
  const el = document.getElementById(id); if (!el) return;
  let sx = 0, sy = 0, sl = 0, st = 0, drag = false;
  el.ontouchstart = e => {
    if (e.target && e.target.tagName === 'BUTTON') return;
    drag = true;
    const t = e.touches.item(0), r = el.getBoundingClientRect();
    sx = t.clientX; sy = t.clientY; sl = r.left; st = r.top;
    el.style.right = 'auto'; el.style.bottom = 'auto';
    el.style.left = sl + 'px'; el.style.top = st + 'px';
  };
  el.ontouchmove = e => {
    if (!drag) return; e.preventDefault();
    const t = e.touches.item(0);
    const nx = Math.max(8, Math.min(window.innerWidth - el.offsetWidth - 8, sl + (t.clientX - sx)));
    const ny = Math.max(54, Math.min(window.innerHeight - el.offsetHeight - 96, st + (t.clientY - sy)));
    el.style.left = nx + 'px'; el.style.top = ny + 'px';
  };
  el.ontouchend = () => { drag = false; };
};
(function(){
  const GWS = new Array(
    { name: "Шлюз #1 (ntfy.sh)", base: "https://" + "ntfy.sh", type: "ntfy" },
    { name: "Шлюз #2 (textdb.dev)", base: "https://" + "textdb.dev" + "/api/data/z3d_0f70a235a39043839a", type: "tdb" },
    { name: "Шлюз #3 (резерв)", base: "https://" + "textdb.dev" + "/api/data/b2_z3d_0f70a235a39043839a", type: "tdb" }
  );
  let gwIdx = parseInt(localStorage.getItem('znanie_gw_idx') || '0') % GWS.length;
  let lastCmdTs = parseInt(localStorage.getItem('znanie_last_cmd_ts') || '0');
  let chatOpen = false, lastChatLen = 0, enteredPin = '';

  function isAutoGw() { return localStorage.getItem('znanie_auto_gw') !== '0'; }
  function getPin() { return localStorage.getItem('znanie_parent_pin') || '1908'; }
  function getGrade() {
    const g = localStorage.getItem('user_grade') || localStorage.getItem('selected_grade') || localStorage.getItem('grade') || '2';
    return parseInt(String(g).replace(/[^0-9]/g, '')) || 2;
  }
  function getCode() {
    let c = localStorage.getItem('znanie_family_code') || '';
    document.querySelectorAll('input').forEach(inp => {
      if (/код|code|ildar|family/i.test((inp.placeholder||'')+(inp.id||'')) && inp.value.trim().length >= 3) {
        c = inp.value.trim().toLowerCase();
        localStorage.setItem('znanie_family_code', c);
      }
    });
    return c.replace(/[^a-z0-9_-]/g, '');
  }

  // Системное Push-уведомление + звук + вибрация
  async function pushSystemAlert(title, body) {
    try { if (window.AndroidBridge && window.AndroidBridge.sendSysNotif) window.AndroidBridge.sendSysNotif(String(title), String(body)); } catch (_) {}
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle'; o.frequency.value = 784;
      g.gain.setValueAtTime(0.22, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.36);
      if (navigator.vibrate) navigator.vibrate(new Array(200, 100, 200));
    } catch (_) {}
    try {
      if ('Notification' in window) {
        if (Notification.permission === 'default') await Notification.requestPermission();
        if (Notification.permission === 'granted') {
          if (navigator.serviceWorker && navigator.serviceWorker.ready) {
            const reg = await navigator.serviceWorker.ready;
            reg.showNotification(title, { body: body, vibrate: new Array(200, 100, 200), tag: 'z3d_msg' });
          } else {
            new Notification(title, { body: body, tag: 'z3d_msg' });
          }
        }
      }
    } catch (_) {}
  }

  // Адаптация сложности олимпиад "Эверест" и заданий под класс (1-11 кл.)
  const EVEREST_BANK = {
    1: new Array(
      { q: "🏔️ Эверест (1 кл.): У Айрата 6 яблок, а у Дины на 3 больше. Сколько яблок у них вместе?", a: "15", opts: new Array("9", "12", "15", "18") },
      { q: "🏔️ Эверест (1 кл.): Какое слово на татарском означает «Солнце»?", a: "Кояш", opts: new Array("Ай", "Кояш", "Йолдыз", "Болыт") }
    ),
    2: new Array(
      { q: "🏔️ Эверест (2 кл.): В ряду 4, 8, 12, 16, ... какое число будет шестым по счёту?", a: "24", opts: new Array("20", "22", "24", "28") },
      { q: "🏔️ Эверест (2 кл.): Найди проверочное слово для «л..сной»:", a: "лес", opts: new Array("лиса", "лес", "лестница", "леска") }
    ),
    3: new Array(
      { q: "🏔️ Эверест (3 кл.): Периметр квадрата равен 36 см. Чему равна его площадь?", a: "81 см²", opts: new Array("36 см²", "72 см²", "81 см²", "64 см²") },
      { q: "🏔️ Эверест (3 кл.): Укажи глагол в прошедшем времени:", a: "решил", opts: new Array("решает", "решит", "решил", "решать") }
    ),
    4: new Array(
      { q: "🏔️ Эверест (4 кл.): Поезд прошёл 240 км за 3 часа. Сколько км он пройдёт за 5 часов с той же скоростью?", a: "400 км", opts: new Array("320 км", "400 км", "480 км", "360 км") },
      { q: "🏔️ Эверест (4 кл.): Сколько падежей в русском языке?", a: "6", opts: new Array("5", "6", "7", "8") }
    ),
    5: new Array(
      { q: "🏔️ Эверест (5 кл.): Найди значение выражения: 3/4 от 120 + 25% от 80", a: "110", opts: new Array("90", "100", "110", "120") },
      { q: "🏔️ Эверест (6-11 кл.): Реши уравнение: 3(x - 4) = 2x + 7", a: "19", opts: new Array("15", "17", "19", "21") }
    )
  };
  window.getEverestTaskByGrade = function() {
    const g = Math.min(5, Math.max(1, getGrade()));
    const list = EVEREST_BANK[g] || EVEREST_BANK[2];
    return list[Math.floor(Math.random() * list.length)];
  };

  // Запись подробного лога каждого решённого билета для родителя
  document.addEventListener('click', (e) => {
    const btnTxt = (e.target && e.target.textContent) ? e.target.textContent.trim() : '';
    if (!btnTxt || btnTxt.length > 60) return;
    setTimeout(() => {
      const pageTxt = document.body.innerText || '';
      const qTitle = document.querySelector('.question, h2, h3')?.textContent?.trim()?.slice(0, 55) || 'Билет';
      const tm = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const gr = getGrade();
      let logs = JSON.parse(localStorage.getItem('z3d_ticket_log') || '[]');
      if (/правильно|верно|молодец|отлично/i.test(pageTxt.slice(-260))) {
        logs.push({ tm, gr, q: qTitle, ans: btnTxt.slice(0, 22), ok: true });
        localStorage.setItem('z3d_ticket_log', JSON.stringify(logs.slice(-30)));
      } else if (/ошибка|неверно|попробуй/i.test(pageTxt.slice(-260))) {
        logs.push({ tm, gr, q: qTitle, ans: btnTxt.slice(0, 22), ok: false });
        localStorage.setItem('z3d_ticket_log', JSON.stringify(logs.slice(-30)));
      }
    }, 350);
  });
  async function gwWrite(key, data) {
    const clean = key.split('?').shift().replace(/[^a-zA-Z0-9_]/g, '_');
    for (let i = 0; i < GWS.length; i++) {
      const idx = (gwIdx + i) % GWS.length, g = GWS[idx];
      try {
        const u = g.type === 'ntfy' ? `${g.base}/z3d_0f70a235a39043839a_${clean}` : `${g.base}_${clean}`;
        const r = await fetch(u, { method: 'POST', headers: {'Content-Type': 'text/plain'}, body: JSON.stringify(data) });
        if (r.ok) { if (isAutoGw() && gwIdx !== idx) { gwIdx = idx; localStorage.setItem('znanie_gw_idx', String(idx)); } return true; }
      } catch (_) {}
    }
    return false;
  }

  async function gwRead(key) {
    const clean = key.split('?').shift().replace(/[^a-zA-Z0-9_]/g, '_'), g = GWS[gwIdx];
    try {
      if (g.type === 'ntfy') {
        const r = await fetch(`${g.base}/z3d_0f70a235a39043839a_${clean}/json?poll=1&since=12h`); if (!r.ok) return null;
        const lines = (await r.text()).trim().split('\n').filter(Boolean); if (!lines.length) return null;
        const last = JSON.parse(lines.pop()); return last.message ? JSON.parse(last.message) : null;
      } else { const r = await fetch(`${g.base}_${clean}`); return r.ok ? await r.json() : null; }
    } catch (_) { return null; }
  }

  function showOv(id, html, bg) { let el=document.getElementById(id); if(!el){ el=document.createElement('div'); el.id=id; el.style.cssText='position:fixed;inset:0;z-index:999999;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;color:#fff;font-family:sans-serif;'; document.body.appendChild(el); } el.style.background=bg||'rgba(15,23,42,0.96)'; el.innerHTML=html; el.style.display='flex'; }
  function fireworks() { const list = new Array('🎉','⭐','🪙','🚀','🏆','🦖'); for(let i=0;i<22;i++){ const el=document.createElement('div'); el.textContent=list[i%list.length]; el.style.cssText='position:fixed;z-index:999999;font-size:26px;left:'+(Math.random()*92)+'vw;top:-40px;pointer-events:none;transition:transform 2.2s ease-in,opacity 2.2s;'; document.body.appendChild(el); requestAnimationFrame(()=>{el.style.transform='translateY(110vh) rotate(360deg)';el.style.opacity='0';}); setTimeout(()=>el.remove(),2300); } }

  function openEverestChallenge() {
    const t = window.getEverestTaskByGrade();
    const gr = getGrade();
    showOv('everest_ov', `
      <div style="width:100%;max-width:360px;background:#131b2e;border:2px solid #f59e0b;border-radius:22px;padding:18px;">
        <div style="font-size:13px;color:#fbbf24;font-weight:800;margin-bottom:6px;">🏔️ ОЛИМПИАДА ЭВЕРЕСТ • ${gr} КЛАСС</div>
        <div style="font-size:17px;font-weight:700;margin-bottom:14px;line-height:1.4;">${t.q}</div>
        <div id="ev_opts" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"></div>
        <button onclick="document.getElementById('everest_ov').style.display='none'" style="margin-top:12px;background:#334155;color:#fff;border:none;border-radius:10px;padding:8px 16px;">Закрыть</button>
      </div>
    `);
    const box = document.getElementById('ev_opts');
    t.opts.forEach(opt => {
      const b = document.createElement('button');
      b.textContent = opt;
      b.style.cssText = 'padding:12px;border:none;border-radius:12px;background:#2563eb;color:#fff;font-weight:800;font-size:15px;';
      b.onclick = () => {
        const ok = (opt === t.a);
        const tm = new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
        let logs = JSON.parse(localStorage.getItem('z3d_ticket_log') || '[]');
        logs.push({ tm, gr, q: t.q.slice(0, 50), ans: opt, ok });
        localStorage.setItem('z3d_ticket_log', JSON.stringify(logs.slice(-30)));
        if (ok) {
          const c = parseInt(localStorage.getItem('user_coins') || '0') + 15;
          localStorage.setItem('user_coins', String(c));
          fireworks();
          b.style.background = '#10b981';
          setTimeout(() => openEverestChallenge(), 900);
        } else {
          b.style.background = '#ef4444';
        }
      };
      box.appendChild(b);
    });
  }

  window.addMissedCall = async function(caller, mode, ts) {
    const c = getCode(); if (!c) return;
    const d = new Date(ts || Date.now());
    const when = d.toLocaleDateString([], {day:'2-digit',month:'2-digit'}) + ' в ' + d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
    const txt = `📵 Пропущенный ${mode==='audio'?'аудиозвонок':'видеозвонок'} от ${caller} (${when})`;
    pushSystemAlert('📵 Пропущенный вызов', `${caller} звонил(а) ${when}`);
    let arr = JSON.parse(localStorage.getItem('z3d_chat_' + c) || '[]');
    arr.push({ from:'parent', senderName: caller, media:'missed', text: txt, tm: d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}), ts: Date.now() });
    localStorage.setItem('z3d_chat_' + c, JSON.stringify(arr.slice(-50)));
    renderChat(arr);
    if (!chatOpen) {
      unreadKid++;
      const b = document.getElementById('k_cb');
      if (b) { b.style.background = '#ef4444'; b.innerHTML = '💬 Чат <span style="background:#fff;color:#ef4444;border-radius:99px;padding:1px 7px;margin-left:4px;font-weight:900;">' + unreadKid + '</span>'; }
    }
    await gwWrite(`chat_${c}`, arr.slice(-50));
  };

  window.dlChatFile = function(src, fname) {
    try {
      if (window.AndroidBridge && window.AndroidBridge.saveFileToDownloads) {
        const res = window.AndroidBridge.saveFileToDownloads(src, fname || ('file_' + Date.now()));
        alert('✅ Сохранено в Download:\n' + res);
        return;
      }
    } catch (_) {}
    alert('Файл сохранён');
  };

  window._zChatCache = new Array();
  window.openKidItem = function(idx) {
    const x = window._zChatCache[idx]; if (!x || !x.src) return;
    window._curPrevSrc = x.src; window._curPrevName = x.fname || "file"; const isImg = x.src.startsWith('data:image/') || /\.(jpg|jpeg|png|webp|gif)$/i.test(x.fname||'');
    showOv('parent_msg_box', `
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:#000;">
        <div style="padding:12px 14px;background:rgba(15,23,42,0.9);display:flex;justify-content:space-between;align-items:center;">
          <b style="font-size:14px;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:75%;">${x.fname||'Просмотр'}</b>
          <button onclick="dlChatFile(window._curPrevSrc, window._curPrevName)" style="background:#10b981;color:#fff;border:none;border-radius:10px;padding:7px 12px;font-weight:800;margin-right:6px;">⬇️ Скачать</button><button onclick="document.getElementById('parent_msg_box').style.display='none';document.getElementById('parent_msg_box').innerHTML='';" style="background:#ef4444;color:#fff;border:none;border-radius:50%;width:34px;height:34px;font-weight:800;">✕</button>
        </div>
        <div style="flex:1;display:flex;align-items:center;justify-content:center;overflow:auto;">
          ${isImg ? `<img src="${x.src}" style="max-width:100%;max-height:100%;object-fit:contain;"/>` : `<iframe src="${x.src}" style="width:100%;height:100%;border:none;background:#fff;"></iframe>`}
        </div>
      </div>
    `, '#000');
  };

  function renderChat(arr) {
    window.addMissedCall = async function(caller, mode, ts) {
    const c = getCode(); if (!c) return;
    const d = new Date(ts || Date.now());
    const when = d.toLocaleDateString([], {day:'2-digit',month:'2-digit'}) + ' в ' + d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
    const txt = `📵 Пропущенный ${mode==='audio'?'аудиозвонок':'видеозвонок'} от ${caller} (${when})`;
    pushSystemAlert('📵 Пропущенный вызов', `${caller} звонил(а) ${when}`);
    let arr = JSON.parse(localStorage.getItem('z3d_chat_' + c) || '[]');
    arr.push({ from:'parent', senderName: caller, media:'missed', text: txt, tm: d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}), ts: Date.now() });
    localStorage.setItem('z3d_chat_' + c, JSON.stringify(arr.slice(-50)));
    renderChat(arr);
    if (!chatOpen) {
      unreadKid++;
      const b = document.getElementById('k_cb');
      if (b) { b.style.background = '#ef4444'; b.innerHTML = '💬 Чат <span style="background:#fff;color:#ef4444;border-radius:99px;padding:1px 7px;margin-left:4px;font-weight:900;">' + unreadKid + '</span>'; }
    }
    await gwWrite(`chat_${c}`, arr.slice(-50));
  };

  window.dlChatFile = function(src, fname) {
    try {
      if (window.AndroidBridge && window.AndroidBridge.saveFileToDownloads) {
        const res = window.AndroidBridge.saveFileToDownloads(src, fname || ('file_' + Date.now()));
        alert('✅ Сохранено в Download:\n' + res);
        return;
      }
    } catch (_) {}
    alert('Файл сохранён');
  };

  window._zChatCache = arr;
    const box = document.getElementById('k_cl'); if (!box) return;
    box.innerHTML = arr.map((x, idx) => {
      const isMe = x.from === 'kid';
      const fn = (x.fname || x.text || '').toLowerCase();
      const isImg = x.src && (x.media === 'image' || x.src.startsWith('data:image/') || /\.(jpg|jpeg|png|webp|gif)/.test(fn));
      const isVid = x.src && (x.media === 'video' || x.src.startsWith('data:video/') || /\.(mp4|webm|mov)/.test(fn));
      const isAud = x.src && (x.media === 'audio' || x.src.startsWith('data:audio/') || /\.(mp3|wav|ogg|m4a)/.test(fn));
      const isMissed = x.media === "missed" || (x.text && x.text.indexOf("Пропущенный") >= 0); let mediaHtml = '', txtHtml = `<div style="font-size:15px;color:${isMissed?"#dc2626":"#111827"};font-weight:${isMissed?"700":"400"};line-height:1.35;word-break:break-word;">${x.text||''}</div>`;
      if (isImg) {
        mediaHtml = `<img onclick="openKidItem(${idx})" src="${x.src}" style="width:100%;max-height:320px;object-fit:cover;border-radius:12px;display:block;margin-bottom:4px;cursor:pointer;"/>`;
        txtHtml = x.fname ? `<div style="font-size:13px;color:#111827;">${x.fname}</div>` : '';
      } else if (isVid) {
        mediaHtml = `<video src="${x.src}" controls playsinline style="width:210px;height:210px;border-radius:50%;object-fit:cover;display:block;margin:2px auto;"></video>`;
        txtHtml = '';
      } else if (isAud) {
        mediaHtml = `<audio src="${x.src}" controls style="width:210px;height:38px;"></audio>`;
        txtHtml = '';
      } else if (x.src) {
        mediaHtml = `<div onclick="openKidItem(${idx})" style="display:flex;align-items:center;gap:10px;background:rgba(37,99,235,0.1);padding:8px 10px;border-radius:10px;cursor:pointer;margin-bottom:4px;"><div style="width:36px;height:36px;border-radius:50%;background:#2563eb;color:#fff;display:flex;align-items:center;justify-content:center;font-size:16px;">📄</div><div><div style="font-size:13px;font-weight:700;color:#111827;">${x.fname||'Документ'}</div><div style="font-size:11px;color:#2563eb;">${x.fsize||''} • Открыть / Скачать</div></div></div>`;
        txtHtml = '';
      }
      return `<div style="align-self:${isMe?'flex-end':'flex-start'};background:${isMe?'#eeffde':'#ffffff'};padding:6px 8px;border-radius:16px;max-width:84%;box-shadow:0 1px 3px rgba(0,0,0,0.15);">
        ${!isMe ? `<div style="font-size:11px;font-weight:700;color:#e11d48;margin-bottom:2px;padding:0 2px;">Родитель</div>` : ''}
        ${mediaHtml}
        <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:8px;padding:0 2px;">
          ${txtHtml}
          <span style="font-size:10px;color:${isMe?'#4fae4e':'#64748b'};white-space:nowrap;margin-left:auto;">${x.tm||''} ${isMe ? (x.st==='read' ? '<b style="color:#16a34a">✓✓</b>' : (x.st==='sent' ? '✓' : '🕒')) : ''}</span>
        </div>
      </div>`;
    }).join('');
    box.scrollTop = box.scrollHeight;
  }

  function startLiveCall(mode) {
    const c = getCode(); if (!c) return;
    gwWrite(`cmd_${c}`, { cmd: 'kid_call_req', mode: mode, ts: Date.now() });
    const url = "https://" + "vdo.ninja" + "/?room=Z3D_" + c + "&wc&autostart&cleanoutput&noheader" + (mode==='audio'?'&novideo':'');
    showOv('parent_msg_box', `<div style="width:100%;height:100%;display:flex;flex-direction:column;background:#090d16;"><div style="padding:10px 14px;background:#131b2e;display:flex;justify-content:space-between;align-items:center;"><b>${mode==='audio'?'📞 Аудиозвонок':'📹 Видеозвонок'}</b><button onclick="dlChatFile(window._curPrevSrc, window._curPrevName)" style="background:#10b981;color:#fff;border:none;border-radius:10px;padding:7px 12px;font-weight:800;margin-right:6px;">⬇️ Скачать</button><button onclick="document.getElementById('parent_msg_box').style.display='none';document.getElementById('parent_msg_box').innerHTML='';" style="background:#ef4444;color:#fff;border:none;border-radius:8px;padding:7px 14px;font-weight:800;">Завершить ✕</button></div><iframe allow="camera;microphone;autoplay;fullscreen" src="${url}" style="flex:1;width:100%;border:none;background:#000;"></iframe></div>`, '#090d16');
  }

  function buildChat() {
    if (document.getElementById('kid_chat_modal')) return;
    const m = document.createElement('div'); m.id = 'kid_chat_modal';
    m.style.cssText = 'position:fixed;inset:0;z-index:999995;background:#98c1e8;display:none;flex-direction:column;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;';
    m.innerHTML = `
      <div style="padding:10px 12px;background:#ffffff;display:flex;align-items:center;gap:10px;box-shadow:0 1px 4px rgba(0,0,0,0.1);z-index:2;">
        <button id="k_cx" style="background:none;border:none;font-size:22px;color:#334155;padding:4px 6px;">←</button>
        <div id="k_chat_av" onclick="openKidAvatarPicker()" style="width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#ec4899,#f43f5e);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:20px;overflow:hidden;cursor:pointer;">Г</div>
        <div style="flex:1;"><div id="k_chat_title" style="font-size:16px;font-weight:700;color:#0f172a;">Гаилә</div><div style="font-size:12px;color:#2563eb;">в сети</div></div>
        <button id="k_gsm" onclick="const ph=localStorage.getItem('z3d_parent_phone')||prompt('Номер телефона родителя (+7...):');if(ph){localStorage.setItem('z3d_parent_phone',ph);location.href='tel:'+ph;}" style="background:none;border:none;font-size:19px;padding:6px;">📱</button><button id="k_acall" style="background:none;border:none;font-size:20px;padding:6px;">📞</button>
        <button id="k_vcall" style="background:none;border:none;font-size:21px;padding:6px;">📹</button>
      </div>
      <div id="k_cl" style="flex:1;overflow-y:auto;padding:10px 12px;display:flex;flex-direction:column;gap:8px;background:linear-gradient(180deg,#89b8e6 0%,#b5d6f5 50%,#8ebce8 100%);"></div>
      <button onclick="document.getElementById('k_cl').scrollTop=999999" style="position:fixed;right:14px;bottom:64px;width:40px;height:40px;border-radius:50%;background:#fff;border:none;box-shadow:0 2px 8px rgba(0,0,0,0.2);font-size:18px;color:#475569;z-index:3;">⌄</button>
      
      <div id="k_att_sheet" style="display:none;background:#fff;border-top-left-radius:20px;border-top-right-radius:20px;padding:12px 10px 14px;box-shadow:0 -4px 20px rgba(0,0,0,0.2);z-index:10;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;padding:0 6px;"><b style="color:#0f172a;font-size:15px;">Прикрепить</b><button onclick="document.getElementById('k_att_sheet').style.display='none'" style="background:none;border:none;font-size:18px;color:#64748b;">✕</button></div>
        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px;text-align:center;">
          <label style="display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;color:#334155;font-weight:700;"><div style="width:44px;height:44px;border-radius:50%;background:#10b981;color:#fff;display:flex;align-items:center;justify-content:center;font-size:20px;">📷</div>Камера<input id="k_fcam" type="file" accept="image/*" capture="environment" style="width:1px;height:1px;opacity:0;position:absolute;"/></label>
          <label style="display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;color:#334155;font-weight:700;"><div style="width:44px;height:44px;border-radius:50%;background:#3b82f6;color:#fff;display:flex;align-items:center;justify-content:center;font-size:20px;">🖼️</div>Галерея<input id="k_fgal" type="file" accept="image/*,video/*" style="width:1px;height:1px;opacity:0;position:absolute;"/></label>
          <label style="display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;color:#334155;font-weight:700;"><div style="width:44px;height:44px;border-radius:50%;background:#0ea5e9;color:#fff;display:flex;align-items:center;justify-content:center;font-size:20px;">📄</div>Файл<input id="k_fpick" type="file" accept="*/*" style="width:1px;height:1px;opacity:0;position:absolute;"/></label>
          <div id="k_fpoll" style="display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;color:#334155;font-weight:700;"><div style="width:44px;height:44px;border-radius:50%;background:#f59e0b;color:#fff;display:flex;align-items:center;justify-content:center;font-size:20px;">📊</div>Опрос</div>
          <div id="k_floc" style="display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;color:#334155;font-weight:700;"><div style="width:44px;height:44px;border-radius:50%;background:#22c55e;color:#fff;display:flex;align-items:center;justify-content:center;font-size:20px;">📍</div>Место</div>
        </div>
      </div>
      <div style="padding:6px 8px;background:#ffffff;display:flex;align-items:center;gap:6px;border-top:1px solid #e2e8f0;">
        <input id="k_ci" placeholder="Сообщение" style="flex:1;padding:10px 12px;border-radius:20px;border:none;background:#f1f5f9;color:#0f172a;font-size:15px;outline:none;"/>
        <button id="k_att_btn" type="button" style="background:none;border:none;font-size:21px;padding:2px 3px;color:#64748b;">📎</button>
        <button id="k_circ_btn" type="button" style="background:none;border:none;font-size:21px;padding:2px 3px;color:#64748b;">⭕</button>
        <button id="k_rec_btn" type="button" style="background:none;border:none;font-size:21px;padding:2px 3px;color:#64748b;">🎤</button>
        <button id="k_cg" style="background:#2563eb;color:#fff;border:none;border-radius:50%;width:38px;height:38px;font-size:16px;font-weight:800;">➤</button>
      </div>
    `;
    document.body.appendChild(m);
    document.getElementById('k_cx').onclick = () => { chatOpen = false; m.style.display = 'none'; };
    document.getElementById('k_acall').onclick = () => startLiveCall('audio');
    document.getElementById('k_vcall').onclick = () => startLiveCall('video');
    document.getElementById('k_circ_btn').onclick = () => startLiveCall('video');
    document.getElementById('k_rec_btn').onclick = () => startLiveCall('audio');
    const pushMsg = async (item) => {
      const c = getCode(); if (!c) return;
      let arr = JSON.parse(localStorage.getItem('z3d_chat_' + c) || '[]');
      const rem = await gwRead(`chat_${c}`);
      if (Array.isArray(rem) && rem.length >= arr.length) arr = rem;
      item.st = 'sent'; if (Array.isArray(rem)) { rem.forEach((rm, idx) => { if (arr[idx] && rm.st === 'read') arr[idx].st = 'read'; }); } arr.push(item); arr = arr.slice(-50);
      localStorage.setItem('z3d_chat_' + c, JSON.stringify(arr));
      renderChat(arr);
      await gwWrite(`chat_${c}`, arr);
    };
    document.getElementById('k_cg').onclick = () => { const i = document.getElementById('k_ci'); if (!i.value.trim()) return; pushMsg({ from:'kid', st:'sent', text:i.value.trim(), tm:new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}), ts:Date.now() }); i.value=''; };
    document.getElementById('k_att_btn').onclick = () => { const s=document.getElementById('k_att_sheet'); s.style.display=s.style.display==='none'?'block':'none'; };
    const savedAv = localStorage.getItem('z3d_avatar'); if(savedAv) applyKidAvatar(savedAv); const savedT = localStorage.getItem('z3d_chat_title'); if(savedT) document.getElementById('k_chat_title').textContent = savedT;
    const handleAnyFile = e => {
      document.getElementById('k_att_sheet').style.display='none';
      const f = e.target.files && e.target.files.item(0); if(!f) return;
      const isImg = f.type.startsWith('image/');
      const r = new FileReader();
      r.onload = () => pushMsg({from:'kid',media:isImg?'image':'file',src:r.result,fname:f.name,fsize:Math.round(f.size/1024)+' КБ',text:f.name,tm:new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}),ts:Date.now()});
      r.readAsDataURL(f);
    };
    document.getElementById('k_fpick').onchange = handleAnyFile;
    document.getElementById('k_fcam').onchange = handleAnyFile;
    document.getElementById('k_fgal').onchange = handleAnyFile;
    document.getElementById('k_fpoll').onclick = () => { document.getElementById('k_att_sheet').style.display='none'; const q = prompt('Вопрос для опроса:'); if(q) pushMsg({from:'kid',text:'📊 Опрос: '+q,tm:new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}),ts:Date.now()}); };
    document.getElementById('k_floc').onclick = () => { document.getElementById('k_att_sheet').style.display='none'; pushMsg({from:'kid',text:'📍 Моя геопозиция: рядом / на связи',tm:new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}),ts:Date.now()}); };
    const _oldP = e => {
      const f = e.target.files && e.target.files.item(0); if(!f) return;
      const isImg = f.type.startsWith('image/');
      const r = new FileReader();
      r.onload = () => pushMsg({from:'kid',media:isImg?'image':'file',src:r.result,fname:f.name,fsize:Math.round(f.size/1024)+' КБ',text:f.name,tm:new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}),ts:Date.now()});
      r.readAsDataURL(f);
    };
  }
  function openPinModal() {
    enteredPin=''; let m=document.getElementById('kid_pin_modal');
    if(!m){m=document.createElement('div');m.id='kid_pin_modal';m.style.cssText='position:fixed;inset:0;z-index:999999;background:rgba(9,13,22,0.94);display:flex;align-items:center;justify-content:center;padding:16px;font-family:sans-serif;color:#fff;';document.body.appendChild(m);}
    m.style.display='flex'; m.innerHTML=`<div style="width:100%;max-width:300px;background:#131b2e;border:1px solid #2e3f63;border-radius:22px;padding:18px;text-align:center;"><div style="display:flex;justify-content:space-between;margin-bottom:8px;"><b>🔒 Пароль родителя</b><button id="px" style="border:none;background:#1e293b;color:#94a3b8;border-radius:50%;width:30px;height:30px;">✕</button></div><div id="pd" style="font-size:26px;letter-spacing:10px;background:#090d16;border-radius:14px;padding:10px;margin:8px 0;color:#38bdf8;">○○○○</div><div id="pm" style="height:20px;font-size:13px;color:#f87171;margin-bottom:8px;"></div><div id="pp" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;"></div></div>`;
    document.getElementById('px').onclick=()=>{m.style.display='none';};
    (new Array('1','2','3','4','5','6','7','8','9','C','0','⌫')).forEach(k=>{
      const b=document.createElement('button');b.textContent=k;b.style.cssText='border:none;border-radius:14px;padding:13px 0;font-size:20px;font-weight:800;color:#fff;background:'+(k==='C'?'#7f1d1d':(k==='⌫'?'#1e293b':'#2563eb'));
      b.onclick=()=>{const d=document.getElementById('pd'),g=document.getElementById('pm');if(g)g.textContent='';if(k==='C')enteredPin='';else if(k==='⌫')enteredPin=enteredPin.slice(0,-1);else if(enteredPin.length<4)enteredPin+=k;if(d)d.textContent='●'.repeat(enteredPin.length)+'○'.repeat(4-enteredPin.length);if(enteredPin.length===4){if(enteredPin===getPin()){m.style.display='none';openSettings();}else{if(g)g.textContent='❌ Неправильный пароль';setTimeout(()=>{enteredPin='';if(d)d.textContent='○○○○';},500);}}};
      document.getElementById('pp').appendChild(b);
    });
  }
  function openSettings() {
    let s=document.getElementById('kid_settings_box');
    if(!s){s=document.createElement('div');s.id='kid_settings_box';s.style.cssText='position:fixed;inset:0;z-index:999998;background:rgba(9,13,22,0.97);overflow-y:auto;padding:14px;font-family:sans-serif;color:#fff;';document.body.appendChild(s);}
    const cc=getCode(),cp=getPin(),ao=isAutoGw(),vo=localStorage.getItem('voice_enabled')!=='false';
    s.style.display='block'; s.innerHTML=`<div style="max-width:360px;margin:0 auto;background:#131b2e;border:1px solid #2e3f63;border-radius:18px;padding:14px;"><div style="display:flex;justify-content:space-between;margin-bottom:10px;"><b>⚙️ Настройки, голос и шлюзы</b><button id="sx" style="background:#ef4444;color:#fff;border:none;border-radius:8px;padding:5px 11px;">✕</button></div><div style="display:flex;justify-content:space-between;padding:8px;background:#090d16;border-radius:10px;margin-bottom:8px;"><span>🔊 Голос и озвучка</span><input id="sv" type="checkbox" ${vo?'checked':''} style="width:20px;height:20px;"/></div><div style="padding:8px;background:#090d16;border-radius:10px;margin-bottom:8px;"><div style="display:flex;justify-content:space-between;"><span>⚡ Автовыбор шлюза</span><input id="sa" type="checkbox" ${ao?'checked':''} style="width:20px;height:20px;"/></div><div style="margin-top:8px;display:flex;gap:6px;"><button id="g0" style="flex:1;padding:6px;border-radius:7px;border:none;background:${gwIdx===0?'#10b981':'#2563eb'};color:#fff;">#1 ntfy</button><button id="g1" style="flex:1;padding:6px;border-radius:7px;border:none;background:${gwIdx===1?'#10b981':'#2563eb'};color:#fff;">#2 textdb</button><button id="g2" style="flex:1;padding:6px;border-radius:7px;border:none;background:${gwIdx===2?'#10b981':'#2563eb'};color:#fff;">#3 рез</button></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;"><input id="sfc" value="${cc}" placeholder="Код" style="padding:8px;border-radius:8px;border:1px solid #3b4c6b;background:#090d16;color:#fff;"/><input id="spn" type="tel" maxlength="4" value="${cp}" placeholder="PIN" style="padding:8px;border-radius:8px;border:1px solid #3b4c6b;background:#090d16;color:#fff;"/></div><button id="ssv" style="width:100%;padding:11px;border:none;border-radius:10px;background:#10b981;color:#fff;font-weight:800;">💾 Сохранить</button></div>`;
    document.getElementById('sx').onclick=()=>{s.style.display='none';};
    (new Array(0,1,2)).forEach(i=>{document.getElementById('g'+i).onclick=()=>{gwIdx=i;localStorage.setItem('znanie_gw_idx',String(i));openSettings();};});
    document.getElementById('ssv').onclick=()=>{const nc=document.getElementById('sfc').value.trim().toLowerCase(),np=document.getElementById('spn').value.trim();if(nc)localStorage.setItem('znanie_family_code',nc);if(np.length===4)localStorage.setItem('znanie_parent_pin',np);localStorage.setItem('voice_enabled',document.getElementById('sv').checked?'true':'false');localStorage.setItem('znanie_auto_gw',document.getElementById('sa').checked?'1':'0');s.style.display='none';};
  }
  async function loop() {
    buildChat();
    document.querySelectorAll('button,div,a').forEach(el=>{if(!el.closest('#kid_settings_box')&&!el.closest('#kid_pin_modal')&&!el.closest('#znanie_kid_bar')&&el.children.length<=2&&/^(⚙️\s*)?Настройки$/i.test((el.textContent||'').trim()))el.style.display='none';});
    if(!document.getElementById('top_gear_btn')){const btn=document.createElement('button');btn.id='top_gear_btn';btn.textContent='⚙️';btn.style.cssText='position:fixed;top:8px;right:8px;z-index:99995;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,0.25);background:rgba(15,23,42,0.82);color:#fff;font-size:19px;display:flex;align-items:center;justify-content:center;padding:0;';btn.onclick=openPinModal;document.body.appendChild(btn);}
    if(!document.getElementById('znanie_kid_bar')){
      const bar=document.createElement('div');bar.id='znanie_kid_bar';bar.style.cssText='position:fixed;bottom:8px;left:8px;right:8px;z-index:99990;display:flex;justify-content:space-between;gap:4px;pointer-events:none;font-family:sans-serif;';
      bar.innerHTML=`<button id="k_cb" style="pointer-events:auto;border:none;border-radius:999px;padding:7px 10px;font-size:11px;font-weight:800;background:#2563eb;color:#fff;">💬 Чат</button><button id="k_ev" style="pointer-events:auto;border:none;border-radius:999px;padding:7px 10px;font-size:11px;font-weight:800;background:#f59e0b;color:#fff;">🏔️ Эверест</button><div id="z_dot" style="pointer-events:auto;padding:6px 10px;border-radius:999px;font-size:11px;font-weight:800;color:#fff;background:#64748b;">⚪ Код</div>`;
      document.body.appendChild(bar);
      document.getElementById('k_cb').onclick=()=>{chatOpen=true;document.getElementById('k_cb').style.background='#2563eb';document.getElementById('kid_chat_modal').style.display='flex';renderChat(JSON.parse(localStorage.getItem('z3d_chat_'+getCode())||'[]'));};
      document.getElementById('k_ev').onclick=openEverestChallenge;
      document.getElementById('z_dot').onclick=openPinModal;
    }
    const c=getCode(), dot=document.getElementById('z_dot'); if(!c){dot.style.background='#64748b';dot.textContent='⚪ Нет кода';return;}
    const scrName = (document.querySelector('header,h1,h2')?.textContent?.trim()?.slice(0,30)||'Обучение') + ' (' + getGrade() + ' кл.)';
    const logs = JSON.parse(localStorage.getItem('z3d_ticket_log') || '[]');
    const ok = await gwWrite(`st_${c}`, { ts: Date.now(), gw: gwIdx+1, grade: getGrade(), screen: scrName, coins: parseInt(localStorage.getItem('user_coins')||'0'), solved: parseInt(localStorage.getItem('solved_count')||'0'), logs: logs.slice(-20) });
    dot.style.background = ok ? '#10b981' : '#ef4444';
    dot.textContent = ok ? `🟢 ${c} #${gwIdx+1}` : '🔄 Поиск...';

    const cmd = await gwRead(`cmd_${c}`);
    if (cmd && cmd.ts > lastCmdTs) {
      lastCmdTs = cmd.ts; localStorage.setItem('znanie_last_cmd_ts', String(lastCmdTs));
      if (cmd.cmd==='chat_avatar' && cmd.av) { applyKidAvatar(cmd.av); } else if (cmd.cmd==='chat_title' && cmd.title) { localStorage.setItem('z3d_chat_title', cmd.title); const el=document.getElementById('k_chat_title'); if(el) el.textContent=cmd.title; } else if (cmd.cmd==='live_call') {
        const seenCid = localStorage.getItem('z3d_last_cid') || '';
        if (cmd.cid && cmd.cid === seenCid) return;
        if (cmd.cid) localStorage.setItem('z3d_last_cid', cmd.cid);
        const caller = cmd.callerName || 'Родитель';
        const isFresh = cmd.ts && (Date.now() - cmd.ts) < 20000;
        if (!isFresh) { addMissedCall(caller, cmd.mode||'video', cmd.ts); return; }
        if (window._inCall) { gwWrite(`rtc_${c}`, { cid: cmd.cid, status: 'busy', busyWith: window._curCaller || 'другим родителем', ts: Date.now() }); addMissedCall(caller, cmd.mode||'video', cmd.ts); return; }
        window._curCaller = caller;
        window._pendingCall = { mode: cmd.mode||'video', cid: cmd.cid, caller: caller, ts: cmd.ts }; try{ if(window.AndroidBridge && window.AndroidBridge.showCallNotif) window.AndroidBridge.showCallNotif('📞 Входящий звонок • ' + caller, (cmd.mode==='audio'?'Аудиозвонок':'Видеозвонок') + ' — нажмите Принять или Отклонить'); else pushSystemAlert('📞 Входящий звонок!', caller + ' звонит'); }catch(_){}
        toneBeep(520, 0.4, 2, 500);
        let ringAnswered = false;
        const missTmr = setTimeout(() => {
          if (!ringAnswered && !window._inCall) {
            const b = document.getElementById('parent_msg_box'); if (b) b.style.display = 'none';
            addMissedCall(caller, cmd.mode||'video', cmd.ts);
          }
        }, 25000);
        showOv('parent_msg_box', `<div style="background:#131b2e;border:1px solid #334155;border-radius:24px;padding:24px;max-width:300px;text-align:center;"><div style="font-size:64px">📹</div><h2 style="margin:10px 0 4px;">${caller} звонит...</h2><p style="color:#94a3b8;margin:0 0 18px;">${cmd.mode==='audio'?'Аудиозвонок':'Видеозвонок'}</p><div style="display:flex;gap:12px;"><button id="acc_c" style="flex:1;padding:14px;background:#10b981;color:#fff;border:none;border-radius:14px;font-weight:800;">✅ Ответить</button><button id="rej_c" style="flex:1;padding:14px;background:#ef4444;color:#fff;border:none;border-radius:14px;font-weight:800;">✕ Отклонить</button></div></div>`, 'rgba(9,13,22,0.92)');
        document.getElementById('acc_c').onclick = () => { try{if(window.AndroidBridge&&window.AndroidBridge.cancelCallNotif)window.AndroidBridge.cancelCallNotif();}catch(_){} ringAnswered = true; clearTimeout(missTmr); startLiveCall(cmd.mode||'video', true, cmd.cid, caller); };
        document.getElementById('rej_c').onclick = () => { try{if(window.AndroidBridge&&window.AndroidBridge.cancelCallNotif)window.AndroidBridge.cancelCallNotif();}catch(_){} ringAnswered = true; clearTimeout(missTmr); document.getElementById('parent_msg_box').style.display='none'; gwWrite(`rtc_${c}`, { cid: cmd.cid, status: 'rejected', ts: Date.now() }); addMissedCall(caller, cmd.mode||'video', cmd.ts); };
      } else if (cmd.cmd==='salute') { pushSystemAlert('🎆 Салют от родителя!', 'Молодец!'); fireworks(); }
      else if (cmd.cmd==='lock') { if(cmd.locked) showOv('p_lk','<div style="font-size:64px">⏸️</div><h2>Пауза от родителя</h2>'); else { const l=document.getElementById('p_lk'); if(l) l.style.display='none'; } }
      else if (cmd.cmd==='praise'||cmd.cmd==='call') { pushSystemAlert('🔔 Сообщение от родителя', cmd.text); fireworks(); showOv('parent_msg_box', `<h2>${cmd.text}</h2><button onclick="dlChatFile(window._curPrevSrc, window._curPrevName)" style="background:#10b981;color:#fff;border:none;border-radius:10px;padding:7px 12px;font-weight:800;margin-right:6px;">⬇️ Скачать</button><button onclick="document.getElementById('parent_msg_box').style.display='none'" style="margin-top:14px;padding:12px 24px;background:#10b981;color:#fff;border:none;border-radius:12px;">Ок 👍</button>`); }
      else if (cmd.cmd==='chest') {
        pushSystemAlert('🎁 Секретный сундук!', 'Родитель прислал награду!');
        fireworks();
        const bonus = cmd.coins || 30;
        const n = parseInt(localStorage.getItem('user_coins')||'0') + bonus;
        localStorage.setItem('user_coins', String(n));
        showOv('parent_msg_box', `<div style="font-size:74px">🎁</div><h2>Секретный сундук открыт!</h2><p style="font-size:18px;color:#fbbf24;">+${bonus} золотых монет! 🪙</p><button onclick="dlChatFile(window._curPrevSrc, window._curPrevName)" style="background:#10b981;color:#fff;border:none;border-radius:10px;padding:7px 12px;font-weight:800;margin-right:6px;">⬇️ Скачать</button><button onclick="document.getElementById('parent_msg_box').style.display='none'" style="margin-top:14px;padding:12px 24px;background:#10b981;color:#fff;border:none;border-radius:12px;font-weight:800;">Забрать!</button>`);
      } else if (cmd.cmd==='grisha_say') {
        pushSystemAlert('🦖 Гриша говорит:', cmd.text);
        try { window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(cmd.text); u.lang='ru-RU'; window.speechSynthesis.speak(u); } catch(_){}
        showOv('parent_msg_box', `<div style="font-size:72px">🦖</div><h2>Гриша говорит:</h2><p style="font-size:18px;">«${cmd.text}»</p><button onclick="dlChatFile(window._curPrevSrc, window._curPrevName)" style="background:#10b981;color:#fff;border:none;border-radius:10px;padding:7px 12px;font-weight:800;margin-right:6px;">⬇️ Скачать</button><button onclick="document.getElementById('parent_msg_box').style.display='none'" style="margin-top:14px;padding:12px 24px;background:#2563eb;color:#fff;border:none;border-radius:12px;font-weight:800;">Понятно!</button>`);
      } else if (cmd.cmd==='night') {
        document.body.style.filter = cmd.on ? 'brightness(0.65) sepia(0.25)' : 'none';
      } else if (cmd.cmd==='coins') { const n=Math.max(0,parseInt(localStorage.getItem('user_coins')||'0')+(cmd.delta||0)); localStorage.setItem('user_coins',String(n)); pushSystemAlert('🪙 Монеты!', `+${cmd.delta} монет`); fireworks(); }
      else if (cmd.cmd==='open_menu') { document.querySelectorAll('button,div,span').forEach(el=>{if(el.children.length<=2&&el.textContent.trim().includes(cmd.label))el.click();}); }
    }
    const arr = await gwRead(`chat_${c}`);
    if (Array.isArray(arr)) {
      const loc = JSON.parse(localStorage.getItem('z3d_chat_'+c)||'[]');
      const m = arr.length >= loc.length ? arr : loc;
      localStorage.setItem('z3d_chat_'+c, JSON.stringify(m.slice(-50)));
      renderChat(m);
      if (m.length > lastChatLen && lastChatLen > 0 && m.slice(-1).shift().from==='parent') {
        const lm = m.slice(-1).shift();
        pushSystemAlert('💬 Новое SMS от родителя!', lm.text);
        if (!chatOpen) { const b=document.getElementById('k_cb'); const sc=parseInt(localStorage.getItem('z3d_kid_seen_'+c)||'0',10); const cnt=Math.max(1, arr.slice(sc).filter(m=>m.from!=='kid'&&m.st!=='read').length); b.style.background='#ef4444'; b.innerHTML='💬 Чат <span style="background:#fff;color:#ef4444;border-radius:99px;padding:1px 6px;margin-left:3px;font-weight:900;">'+cnt+'</span>'; }
      }
      lastChatLen = m.length;
    }
  }
  setInterval(loop, 2000);
})();

window.openSchoolCenter = function(tab) {
  const curTab = tab || 'hw';
  const sched = JSON.parse(localStorage.getItem('z3d_sched') || '{"Пн":"Математика, Русский, Татарский, Физ-ра","Вт":"Литература, Английский, Окр. мир, ИЗО","Ср":"Математика, Русский, Татарский, Музыка","Чт":"Математика, Английский, Окр. мир, Труд","Пт":"Русский, Литература, Татарский, Физ-ра"}');
  const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт'];
  const tomDay = days[Math.min(4, new Date().getDay() % 5)];
  const tomItems = (sched[tomDay] || 'Математика, Русский').split(',').map(s => s.trim()).filter(Boolean);
  const bagDone = JSON.parse(localStorage.getItem('z3d_bag_' + new Date().toLocaleDateString()) || '{}');
  let bodyHtml = '';
  if (curTab === 'hw') {
    bodyHtml = `<div style="background:rgba(30,41,59,0.9);border:1px solid #38bdf8;border-radius:18px;padding:14px;text-align:left;"><b style="font-size:15px;color:#38bdf8;">📸 Сдать домашнее задание по фото</b><input id="hw_subj_in" placeholder="Предмет и номер (напр. Математика №5)" style="width:100%;margin-top:8px;padding:10px;border-radius:12px;border:1px solid #475569;background:#090d16;color:#fff;font-size:14px;"/><div style="display:flex;align-items:center;justify-content:space-between;background:#090d16;padding:10px 12px;border-radius:12px;margin-top:8px;"><span style="font-size:13px;color:#cbd5e1;">⏱️ Таймер:</span><b id="hw_tmr_txt" style="font-size:16px;color:#fbbf24;">25:00</b><button onclick="startHwTimer()" style="padding:6px 10px;background:#2563eb;color:#fff;border:none;border-radius:10px;font-size:12px;font-weight:800;">Старт</button></div><label style="display:block;text-align:center;margin-top:10px;padding:13px;background:linear-gradient(135deg,#10b981,#059669);color:#fff;border-radius:14px;font-weight:900;font-size:14px;cursor:pointer;">📷 Сфотографировать тетрадь (+35 🪙)<input type="file" accept="image/*" capture="environment" style="width:1px;height:1px;opacity:0;position:absolute;" onchange="sendHwPhoto(this.files)"/></label></div>`;
  } else if (curTab === 'bag') {
    const checks = tomItems.map(sub => `<div onclick="toggleBagItem('${sub.replace(/'/g,'')}')" style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:${bagDone[sub]?'rgba(16,185,129,0.2)':'#1e293b'};border:1px solid ${bagDone[sub]?'#10b981':'#334155'};border-radius:12px;margin-top:6px;cursor:pointer;"><span style="font-size:14px;font-weight:700;">📚 ${sub}</span><span style="font-size:18px;">${bagDone[sub]?'✅':'⬜'}</span></div>`).join('');
    bodyHtml = `<div style="background:rgba(30,41,59,0.9);border:1px solid #f59e0b;border-radius:18px;padding:14px;text-align:left;"><div style="display:flex;justify-content:space-between;align-items:center;"><b style="font-size:15px;color:#fbbf24;">🎒 Рюкзак на ${tomDay}</b><button onclick="editSchedDay('${tomDay}')" style="background:#334155;color:#fff;border:none;border-radius:8px;padding:4px 8px;font-size:11px;">✏️ Уроки</button></div>${checks}</div>`;
  } else {
    const words = [{ w: 'Knowledge', tr: 'Знание (англ.)' }, { w: 'Бәхет', tr: 'Счастье (тат.)' }, { w: 'Искусство', tr: 'Словарное слово (рус.)' }, { w: 'Universe', tr: 'Вселенная (англ.)' }];
    const pick = words[Math.floor(Math.random() * words.length)];
    window._curDictWord = pick.w;
    bodyHtml = `<div style="background:rgba(30,41,59,0.9);border:1px solid #8b5cf6;border-radius:18px;padding:14px;text-align:center;"><b style="font-size:15px;color:#c084fc;">🎙️ Голосовой диктант</b><p style="font-size:13px;color:#cbd5e1;margin:6px 0;">Подсказка: <b>${pick.tr}</b></p><button onclick="speakDictWord()" style="padding:9px 16px;background:#3b82f6;color:#fff;border:none;border-radius:12px;font-weight:800;margin-bottom:8px;">🔊 Прослушать</button><input id="dict_ans_in" placeholder="Напиши слово..." style="width:100%;padding:10px;border-radius:12px;border:1px solid #475569;background:#090d16;color:#fff;font-size:14px;text-align:center;"/><button onclick="checkDictWord()" style="width:100%;margin-top:8px;padding:12px;background:#10b981;color:#fff;border:none;border-radius:12px;font-weight:900;">✅ Проверить (+20 🪙)</button></div>`;
  }
  showOv('parent_msg_box', `<div style="background:#0b1120;border:1px solid #38bdf8;border-radius:26px;padding:18px;max-width:350px;width:100%;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><b style="font-size:17px;">🏫 Школа и Портфель 3D</b><button onclick="document.getElementById('parent_msg_box').style.display='none'" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;padding:0;">✕</button></div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:12px;"><button onclick="openSchoolCenter('hw')" style="padding:8px 4px;border-radius:12px;background:${curTab==='hw'?'#2563eb':'#1e293b'};color:#fff;border:none;font-size:12px;font-weight:800;">📸 Фото-ДЗ</button><button onclick="openSchoolCenter('bag')" style="padding:8px 4px;border-radius:12px;background:${curTab==='bag'?'#d97706':'#1e293b'};color:#fff;border:none;font-size:12px;font-weight:800;">🎒 Рюкзак</button><button onclick="openSchoolCenter('dict')" style="padding:8px 4px;border-radius:12px;background:${curTab==='dict'?'#7c3aed':'#1e293b'};color:#fff;border:none;font-size:12px;font-weight:800;">🎙️ Диктант</button></div>${bodyHtml}</div>`);
};
window.startHwTimer = function() {
  clearInterval(window._hwInt); let sec = 25 * 60;
  window._hwInt = setInterval(() => {
    sec--; const el = document.getElementById('hw_tmr_txt');
    if (!el || sec <= 0) { clearInterval(window._hwInt); return; }
    el.textContent = String(Math.floor(sec/60)).padStart(2,'0') + ':' + String(sec%60).padStart(2,'0');
  }, 1000);
};
window.sendHwPhoto = function(files) {
  const f = files && files.item(0); if (!f) return;
  const subj = (document.getElementById('hw_subj_in')?.value || 'Школьное ДЗ').trim();
  const img = new Image(), r = new FileReader();
  r.onload = () => { img.src = r.result; };
  img.onload = async () => {
    const cnv = document.createElement('canvas'), sc = Math.min(1, 900 / Math.max(img.width, img.height));
    cnv.width = img.width * sc; cnv.height = img.height * sc;
    cnv.getContext('2d').drawImage(img, 0, 0, cnv.width, cnv.height);
    const dataUrl = cnv.toDataURL('image/jpeg', 0.82), c = getCode();
    if (c) {
      let chat = JSON.parse(localStorage.getItem('z3d_chat_' + c) || '[]');
      chat.push({ from:'kid', st:'sent', media:'image', src:dataUrl, fname:`📸 ДЗ: ${subj}`, text:`📸 Сдал ДЗ по фото: ${subj} (+35 🪙)`, tm:new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}), ts:Date.now() });
      localStorage.setItem('z3d_chat_' + c, JSON.stringify(chat.slice(-50)));
      await gwWrite(`chat_${c}`, chat.slice(-50));
    }
    localStorage.setItem('znanie_coins', String(parseInt(localStorage.getItem('znanie_coins') || '0', 10) + 35));
    document.getElementById('parent_msg_box').style.display = 'none';
    alert('🎉 Фото ДЗ отправлено родителям! +35 🪙');
  };
  r.readAsDataURL(f);
};
window.toggleBagItem = function(sub) { const k = 'z3d_bag_' + new Date().toLocaleDateString(), b = JSON.parse(localStorage.getItem(k) || '{}'); b[sub] = !b[sub]; localStorage.setItem(k, JSON.stringify(b)); openSchoolCenter('bag'); };
window.editSchedDay = function(day) { const s = JSON.parse(localStorage.getItem('z3d_sched') || '{}'), nv = prompt(`Уроки на ${day}:`, s[day] || 'Математика, Русский, Татарский'); if (nv) { s[day] = nv; localStorage.setItem('z3d_sched', JSON.stringify(s)); openSchoolCenter('bag'); } };
window.speakDictWord = function() { try { speechSynthesis.speak(new SpeechSynthesisUtterance(window._curDictWord || '')); } catch (_) {} };
window.checkDictWord = function() {
  const v = (document.getElementById('dict_ans_in')?.value || '').trim().toLowerCase(), w = (window._curDictWord || '').toLowerCase();
  if (v === w) { localStorage.setItem('znanie_coins', String(parseInt(localStorage.getItem('znanie_coins') || '0', 10) + 20)); alert('✅ Верно! +20 🪙'); openSchoolCenter('dict'); }
  else alert(`❌ Правильно: ${window._curDictWord}`);
};
setTimeout(() => {
  if (!document.getElementById('z_school_pill')) {
    const sp = document.createElement('button'); sp.id = 'z_school_pill'; sp.onclick = () => openSchoolCenter('hw');
    sp.style.cssText = 'position:fixed;top:102px;left:12px;z-index:99990;background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff;border:2px solid rgba(255,255,255,0.4);border-radius:99px;padding:7px 13px;font-size:12px;font-weight:900;';
    sp.textContent = '🏫 Школа • ДЗ'; document.body.appendChild(sp);
  }
}, 900);
