(function(){
  if (window.__v209ChatMenu) return;
  window.__v209ChatMenu = true;
  window.v209OpenFamilyChat = function() {
    let ov = document.getElementById('v209_chat_ov');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'v209_chat_ov';
      ov.style.cssText = 'position:fixed;inset:0;z-index:99999999;background:rgba(6,10,19,0.9);display:flex;align-items:center;justify-content:center;padding:14px;font-family:sans-serif;color:#fff;';
      ov.onclick = e => { if (e.target === ov) ov.style.display = 'none'; };
      document.body.appendChild(ov);
    }
    ov.style.display = 'flex';
    const room = (localStorage.getItem('z3d_room') || localStorage.getItem('kid_room') || 'нет кода').trim();
    let msgs = [];
    try { msgs = JSON.parse(localStorage.getItem('z3d_chat_msgs') || '[]'); } catch (_) {}
    const clean = msgs.filter(m => {
      const t = typeof m === 'string' ? m : (m.text || m.message || '');
      return t && !/^(PARENT_POLICY:|TELEMETRY:|NOTES_SYNC:|PAUSE_)/.test(t);
    });
    const listHtml = clean.length ? clean.slice(-30).map(m => {
      const isKid = (m.sender || '').includes('Сын') || (m.sender || '').includes('Реб');
      const txt = typeof m === 'string' ? m : (m.text || m.message || '');
      return `<div style="align-self:${isKid?'flex-end':'flex-start'};background:${isKid?'#2563eb':'#1e293b'};padding:8px 12px;border-radius:14px;max-width:82%;font-size:13px;"><div style="font-size:10px;opacity:0.75;">${m.sender || (isKid?'Я':'Родители')}</div><div>${txt}</div></div>`;
    }).join('') : '<div style="text-align:center;color:#64748b;font-size:13px;margin:auto;">Сообщений пока нет. Напиши родителям!</div>';
    ov.innerHTML = `<div style="background:#090d16;border:2px solid #38bdf8;border-radius:22px;padding:14px;max-width:350px;width:100%;height:76vh;display:flex;flex-direction:column;"><div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:8px;border-bottom:1px solid #1e293b;"><div><b style="font-size:16px;color:#38bdf8;">💬 Семейный чат</b><div style="font-size:11px;color:#94a3b8;">Канал: ${room}</div></div><button type="button" onclick="document.getElementById('v209_chat_ov').style.display='none'" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;font-weight:900;">✕</button></div><div style="flex:1;overflow-y:auto;padding:10px 4px;display:flex;flex-direction:column;gap:8px;">${listHtml}</div><div style="display:flex;gap:6px;padding-top:8px;border-top:1px solid #1e293b;"><input id="v209_chat_in" type="text" placeholder="Написать сообщение..." style="flex:1;padding:10px;border-radius:12px;border:1px solid #38bdf8;background:#1e293b;color:#fff;font-size:14px;"/><button type="button" id="v209_chat_send" style="padding:0 16px;border-radius:12px;border:none;background:#10b981;color:#fff;font-weight:900;font-size:16px;">➤</button></div></div>`;
    document.getElementById('v209_chat_send').onclick = () => {
      const v = (document.getElementById('v209_chat_in').value || '').trim();
      if (!v) return;
      const arr = JSON.parse(localStorage.getItem('z3d_chat_msgs') || '[]');
      arr.push({ sender: 'Сын', text: v, ts: Date.now() });
      localStorage.setItem('z3d_chat_msgs', JSON.stringify(arr));
      try { if (typeof sendCmd === 'function') sendCmd(v); } catch (_) {}
      window.v209OpenFamilyChat();
    };
  };
})();
