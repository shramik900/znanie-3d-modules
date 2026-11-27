(function(){
  if (window.__v206SmsReader) return;
  window.__v206SmsReader = true;
  let lastRaw = '';
  setInterval(() => {
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || k === 'z3d_parent_policy') continue;
        const val = localStorage.getItem(k) || '';
        if (val.includes('PARENT_POLICY:')) {
          const m = val.match(/PARENT_POLICY:(\{[^"\\<\n]+\}|(?:\{[\s\S]*?\}))/g);
          if (m && m.length) {
            const clean = m.at(-1).replace('PARENT_POLICY:', '').replace(/\\"/g, '"');
            if (clean !== lastRaw) {
              const pol = JSON.parse(clean);
              if (pol && Array.isArray(pol.grades)) {
                lastRaw = clean;
                localStorage.setItem('z3d_parent_policy', clean);
                localStorage.setItem('z3d_multi_grades', JSON.stringify(pol.grades));
                localStorage.setItem('znanie_grade', String(pol.grades.at(0)));
              }
            }
          }
        }
      }
    } catch (_) {}
  }, 280);
})();
