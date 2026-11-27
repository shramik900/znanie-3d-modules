(function(){
  if (window.__v110ChildBridge) return;
  window.__v110ChildBridge = true;

  function extractCodeFromPill() {
    const all = Array.from(document.querySelectorAll('div, button, span'));
    for (let i = 0; i < all.length; i++) {
      const el = all.at(i);
      if (!el.offsetParent) continue;
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight - 95 && /#\d/.test(el.textContent || '')) {
        const raw = (el.textContent || '').trim();
        const code = raw.split('#').at(0).replace(/[^a-zA-Z0-9а-яА-Я_-]/g, '').toLowerCase();
        if (code && code.length >= 2 && code !== 'неткода') return code;
      }
    }
    return (localStorage.getItem('z3d_room') || localStorage.getItem('kid_room') || localStorage.getItem('znanie_room') || '').trim().toLowerCase();
  }

  function applyPolicyObj(pol) {
    if (!pol || typeof pol !== 'object') return;
    localStorage.setItem('z3d_parent_policy', JSON.stringify(pol));
    if (Array.isArray(pol.grades) && pol.grades.length) {
      localStorage.setItem('z3d_multi_grades', JSON.stringify(pol.grades));
      localStorage.setItem('znanie_grade', String(pol.grades.at(0)));
      localStorage.setItem('z3d_parent_grade', String(pol.grades.at(0)));
      localStorage.setItem('z3d_grades_locked_by_parent', '1');
    }
    if (pol.olympId) localStorage.setItem('z3d_assigned_olymp_id', pol.olympId);
    if (pol.olympTitle) localStorage.setItem('z3d_assigned_olymp_title', pol.olympTitle);
    if (pol.olympSubjKey) localStorage.setItem('z3d_assigned_olymp_subj_key', pol.olympSubjKey);
    if (pol.olympSubjName) localStorage.setItem('z3d_assigned_olymp_subj_name', pol.olympSubjName);
  }

  let prevRoom = '';
  setInterval(() => {
    const code = extractCodeFromPill();
    if (!code) return;
    if (code !== prevRoom) {
      prevRoom = code;
      localStorage.setItem('z3d_room', code);
      localStorage.setItem('kid_room', code);
      localStorage.setItem('znanie_room', code);
    }

    // 1. Проверяем входящие сообщения из активного шлюза (#1/#2/#3)
    const chatRaw = localStorage.getItem('z3d_chat_msgs') || '';
    const mChat = chatRaw.match(/PARENT_POLICY:(\{[^\n"<]+\})/g);
    if (mChat && mChat.length) {
      try { applyPolicyObj(JSON.parse(mChat.at(-1).replace('PARENT_POLICY:', ''))); } catch (_) {}
    }

    // 2. Проверяем прямой облачный топик z3d_cmd_<код>
    fetch(`https://ntfy.sh{code}/json?poll=1&since=2h`)
      .then(r => r.text())
      .then(txt => {
        const lines = txt.trim().split('\n').filter(Boolean);
        for (let i = lines.length - 1; i >= 0; i--) {
          try {
            const obj = JSON.parse(lines.at(i));
            const msg = obj.message || '';
            if (msg.startsWith('PARENT_POLICY:')) {
              applyPolicyObj(JSON.parse(msg.replace('PARENT_POLICY:', '')));
              break;
            }
          } catch (_) {}
        }
      }).catch(() => {});
  }, 1200);

  // Дополняем список скрываемых пунктов бокового меню (включая "Кубики и монеты")
  setInterval(() => {
    const raw = localStorage.getItem('z3d_parent_policy');
    if (!raw) return;
    let pol = null;
    try { pol = JSON.parse(raw); } catch (_) { return; }
    const hidM = new Set(pol.hiddenMenu || Array.of());
    if (hidM.has('cubes')) {
      Array.from(document.querySelectorAll('button, div')).forEach(el => {
        if (/Кубики и монеты/i.test((el.textContent || '').trim()) && el.clientHeight < 95) {
          el.style.setProperty('display', 'none', 'important');
        }
      });
    }
  }, 200);
})();
