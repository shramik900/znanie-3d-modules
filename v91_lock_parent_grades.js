(function(){
  if (window.__v94ChildLock) return;
  window.__v94ChildLock = true;

  function applyParentGrades(arr) {
    if (!Array.isArray(arr) || !arr.length) return;
    localStorage.setItem('z3d_multi_grades', JSON.stringify(arr));
    localStorage.setItem('znanie_grade', String(arr.at(0)));
    localStorage.setItem('z3d_parent_grade', String(arr.at(0)));
    localStorage.setItem('z3d_grades_locked_by_parent', '1');
  }

  setInterval(() => {
    const rawMsgs = localStorage.getItem('z3d_chat_msgs') || '';
    const mGr = rawMsgs.match(/SET_GRADES:\(([0-9,\s]+)\)/g) || rawMsgs.match(/SET_GRADES:\[([0-9,\s]+)\]/g);
    if (mGr && mGr.length) {
      const last = mGr.at(-1);
      if (localStorage.getItem('z3d_v94_applied_gr') !== last) {
        localStorage.setItem('z3d_v94_applied_gr', last);
        const nums = (last.match(/\d+/g) || Array.of('3')).map(Number);
        applyParentGrades(nums);
      }
    }

    const room = (localStorage.getItem('z3d_room') || localStorage.getItem('znanie_room') || 'ildar20').trim().toLowerCase();
    fetch(`https://ntfy.sh{room}/json?poll=1&since=10m`)
      .then(r => r.text())
      .then(txt => {
        const lines = txt.trim().split('\n').filter(Boolean);
        lines.forEach(line => {
          try {
            const obj = JSON.parse(line);
            const msg = obj.message || '';
            if (msg.startsWith('SET_GRADES:') && localStorage.getItem('z3d_v94_cloud_gr') !== msg) {
              localStorage.setItem('z3d_v94_cloud_gr', msg);
              const nums = (msg.match(/\d+/g) || Array.of('3')).map(Number);
              applyParentGrades(nums);
            }
            if (msg.startsWith('SET_OLYMP:') && localStorage.getItem('z3d_v94_cloud_ol') !== msg) {
              localStorage.setItem('z3d_v94_cloud_ol', msg);
              const parts = msg.replace('SET_OLYMP:', '').split('|');
              if (parts.at(0)) localStorage.setItem('z3d_assigned_olymp_id', parts.at(0));
              if (parts.at(1)) localStorage.setItem('z3d_assigned_olymp_title', parts.at(1));
              if (parts.at(2)) localStorage.setItem('z3d_assigned_olymp_subj_key', parts.at(2));
              if (parts.at(3)) localStorage.setItem('z3d_assigned_olymp_subj_name', parts.at(3));
            }
          } catch (_) {}
        });
      }).catch(() => {});
  }, 2500);

  setInterval(() => {
    const isLocked = localStorage.getItem('z3d_grades_locked_by_parent') === '1';
    if (!isLocked) return;

    const curList = window.v11GetGrades ? v11GetGrades() : Array.of(3);
    const allowed = new Set(curList);
    const badge = document.getElementById('v48_multi_word');
    if (badge) {
      badge.textContent = allowed.size > 1 ? '🔒 Мультивыбор родителей' : '🔒 Назначено родителями';
      badge.style.setProperty('background', '#ef4444', 'important');
      badge.style.setProperty('box-shadow', '0 0 10px #ef4444', 'important');
    }

    Array.from(document.querySelectorAll('button')).forEach(btn => {
      if (!btn.offsetParent) return;
      const m = (btn.textContent || '').trim().match(/^(\d{1,2})\s*кл\.?/i);
      if (!m) return;
      const g = parseInt(m.at(1), 10);
      if (g < 1 || g > 11) return;

      const on = allowed.has(g);
      btn.textContent = g + ' кл.' + (on ? ' ✓' : ' 🔒');
      if (on) {
        btn.style.setProperty('background', 'linear-gradient(135deg,#ef4444,#dc2626)', 'important');
        btn.style.setProperty('color', '#ffffff', 'important');
        btn.style.setProperty('border', '2px solid #fca5a5', 'important');
        btn.style.setProperty('box-shadow', '0 4px 12px rgba(239,68,68,0.55)', 'important');
        btn.style.opacity = '1';
      } else {
        btn.style.setProperty('background', '#fef08a', 'important');
        btn.style.setProperty('color', '#713f12', 'important');
        btn.style.opacity = '0.5';
      }

      if (!btn.dataset.v94LockHook) {
        btn.dataset.v94LockHook = '1';
        btn.addEventListener('click', ev => {
          if (localStorage.getItem('z3d_grades_locked_by_parent') === '1') {
            ev.stopImmediatePropagation();
            ev.preventDefault();
            alert('🔒 Классы (' + Array.from(allowed).join(', ') + ' кл.) назначены родителями!');
          }
        }, true);
      }
    });
  }, 200);
})();
