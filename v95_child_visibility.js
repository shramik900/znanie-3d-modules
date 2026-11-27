(function(){
  if (window.__v95ChildVis) return;
  window.__v95ChildVis = true;

  function saveParentPolicy(pol) {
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

  // 1. Слушаем политику видимости от обоих родителей (из чата и из облака)
  setInterval(() => {
    const rawMsgs = localStorage.getItem('z3d_chat_msgs') || '';
    const mPol = rawMsgs.match(/PARENT_POLICY:(\{[^\n"<]+\})/g);
    if (mPol && mPol.length) {
      const last = mPol.at(-1);
      if (localStorage.getItem('z3d_v95_last_pol') !== last) {
        localStorage.setItem('z3d_v95_last_pol', last);
        try { saveParentPolicy(JSON.parse(last.replace('PARENT_POLICY:', ''))); } catch (_) {}
      }
    }

    const room = (localStorage.getItem('z3d_room') || localStorage.getItem('znanie_room') || 'ildar20').trim().toLowerCase();
    fetch(`https://ntfy.sh{room}/json?poll=1&since=15m`)
      .then(r => r.text())
      .then(txt => {
        txt.trim().split('\n').filter(Boolean).forEach(line => {
          try {
            const obj = JSON.parse(line);
            const msg = obj.message || '';
            if (msg.startsWith('PARENT_POLICY:') && localStorage.getItem('z3d_v95_cloud_pol') !== msg) {
              localStorage.setItem('z3d_v95_cloud_pol', msg);
              saveParentPolicy(JSON.parse(msg.replace('PARENT_POLICY:', '')));
            }
          } catch (_) {}
        });
      }).catch(() => {});
  }, 2200);

  // 2. В реальном времени скрываем или возвращаем пункты бокового меню и предметы (даже если боковое меню открыто!)
  const MENU_RULES = [
    { key: 'school', re: /Школьная программа/i },
    { key: 'olymp',  re: /Олимпиада\s*\(РТ\)|Олимпиады:/i },
    { key: 'ex_all', re: /Экзамен:\s*По всем/i },
    { key: 'ex_subj',re: /Экзамен:\s*По предмету/i },
    { key: 'blitz',  re: /Блиц-турнир/i },
    { key: 'errors', re: /Работа над ошибками/i },
    { key: 'cheat',  re: /Обучающая шпаргалка/i },
    { key: 'chess',  re: /3D Шахматы/i },
    { key: 'cubes',  re: /Кубики/i }
  ];

  const SUBJ_RULES = [
    { key: 'math', re: /Математика/i },
    { key: 'rus',  re: /Русский/i },
    { key: 'lit',  re: /Литература/i },
    { key: 'env',  re: /Окружающий/i },
    { key: 'phys', re: /Физика/i },
    { key: 'chem', re: /Химия/i },
    { key: 'bio',  re: /Биология/i },
    { key: 'hist', re: /История/i },
    { key: 'geo',  re: /География/i },
    { key: 'soc',  re: /Обществознание/i },
    { key: 'info', re: /Информатика/i },
    { key: 'eng',  re: /Английский/i },
    { key: 'tat',  re: /Татарский/i },
    { key: 'obzr', re: /ОБЗР/i },
    { key: 'art',  re: /ИЗО и Музыка/i },
    { key: 'tech', re: /Технология/i }
  ];

  setInterval(() => {
    const rawPol = localStorage.getItem('z3d_parent_policy');
    if (!rawPol) return;
    let pol = null;
    try { pol = JSON.parse(rawPol); } catch (_) { return; }

    const hiddenMenu = new Set(pol.hiddenMenu || Array.of());
    const hiddenSubj = new Set(pol.hiddenSubj || Array.of());
    const allowedGrades = new Set(pol.grades || Array.of());

    // А) Классы в боковом меню: назначенные родителями горят КРАСНЫМ, остальные скрываются (или блокируются)
    if (allowedGrades.size > 0) {
      Array.from(document.querySelectorAll('button')).forEach(btn => {
        const m = (btn.textContent || '').trim().match(/^(\d{1,2})\s*кл\.?/i);
        if (!m) return;
        const g = parseInt(m.at(1), 10);
        if (g < 1 || g > 11) return;
        const on = allowedGrades.has(g);
        btn.style.display = on ? '' : 'none';
        if (on) {
          btn.textContent = g + ' кл. ✓';
          btn.style.setProperty('background', 'linear-gradient(135deg,#ef4444,#dc2626)', 'important');
          btn.style.setProperty('color', '#ffffff', 'important');
          btn.style.setProperty('border', '2px solid #fca5a5', 'important');
        }
      });
    }

    // Б) Пункты бокового меню и разделы: выключенные родителями исчезают, включённые появляются обратно!
    Array.from(document.querySelectorAll('button, div.v11_tile')).forEach(el => {
      const t = (el.textContent || '').trim();
      for (let i = 0; i < MENU_RULES.length; i++) {
        const r = MENU_RULES.at(i);
        if (r.re.test(t) && el.clientHeight < 95) {
          el.style.display = hiddenMenu.has(r.key) ? 'none' : '';
        }
      }
    });

    // В) Школьные предметы (на главном экране, в v22_subjects_list и в тренажёре Учи.ру): выключенные исчезают, включённые возвращаются!
    const subjBox = document.getElementById('v22_subjects_list');
    if (subjBox) {
      Array.from(subjBox.children).forEach(card => {
        const t = (card.textContent || '').trim();
        const rule = SUBJ_RULES.find(r => r.re.test(t));
        if (rule && hiddenSubj.has(rule.key)) {
          card.style.display = 'none';
        }
      });
    }
    Array.from(document.querySelectorAll('button')).forEach(btn => {
      if (btn.closest('#v11_modal_ov')) {
        const t = (btn.textContent || '').trim();
        const rule = SUBJ_RULES.find(r => r.re.test(t));
        if (rule) btn.style.display = hiddenSubj.has(rule.key) ? 'none' : 'flex';
      }
    });
  }, 220);
})();
