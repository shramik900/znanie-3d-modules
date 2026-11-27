(function(){
  if (window.__v102ChildClick) return;
  window.__v102ChildClick = true;

  // Прямой гарантированный запуск окна билетов 1-1000 при нажатии на любую карточку предмета
  window.v102OpenTickets = function(subjKey, subjName) {
    if (window.v71LogEvent) v71LogEvent('📋 Выбор билета', `Открыт предмет: ${subjName}`, 'Выбор билета 1–1000');
    if (typeof window.v15OpenSubjectTickets === 'function') {
      window.v15OpenSubjectTickets(subjKey, subjName);
      return;
    }
    // Резервное окно билетов 1-1000, если основной модуль не успел инициализироваться
    const dm = JSON.parse(localStorage.getItem('z3d_done_tickets') || '{}');
    const btns = Array.from({length: 60}, (_, i) => i + 1).map(num => {
      const ok = !!dm[`${subjName} • Билет №${num}`];
      return `<button onclick="v15RunTicket('${subjKey}','${subjName}',${num})" style="padding:11px 4px;border-radius:14px;border:2px solid ${ok?'#10b981':'#334155'};background:${ok?'rgba(16,185,129,0.28)':'#1e293b'};color:#fff;font-weight:800;font-size:12px;">Билет №${num}${ok?' ✅':''}</button>`;
    }).join('');
    v11Modal(`<div id="v11_drag_card" style="background:#0f172a;border:1px solid #38bdf8;border-radius:24px;padding:15px;max-width:355px;width:100%;max-height:86vh;overflow-y:auto;">
      <div id="v11_drag_hdr" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;cursor:move;">
        <div><b style="font-size:16px;">${subjName}</b><div style="font-size:12px;color:#38bdf8;">1000 билетов (ФГОС)</div></div>
        <button onclick="v11Close()" style="background:#334155;color:#fff;border:none;border-radius:50%;width:30px;height:30px;font-weight:900;">✕</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;">${btns}</div>
    </div>`);
  };

  setInterval(() => {
    // 1. Привязываем клик ко всем карточкам предметов в #v100_subjects_grid
    const grid = document.getElementById('v100_subjects_grid');
    if (grid) {
      Array.from(grid.children).forEach(card => {
        if (!card.dataset.v102Bound) {
          card.dataset.v102Bound = '1';
          const attr = card.getAttribute('onclick') || '';
          const m = attr.match(/v15OpenSubjectTickets\('([^']+)','([^']+)'\)/);
          const sk = m ? m.at(1) : 'math';
          const sn = m ? m.at(2) : (card.querySelector('div div') ? card.querySelector('div div').textContent.trim() : 'Предмет');
          card.removeAttribute('onclick');
          card.addEventListener('click', ev => {
            ev.stopPropagation();
            window.v102OpenTickets(sk, sn);
          });
        }
      });
    }

    // 2. Добавляем в блок плиток #v11_hub недостающие плитки ("⛰️ Олимпиада" и "🏆 Портфолио и Награды")
    const hub = document.getElementById('v11_hub');
    if (hub && !document.getElementById('v102_olymp_tile')) {
      const tOl = document.createElement('div');
      tOl.id = 'v102_olymp_tile';
      tOl.className = 'v11_tile';
      tOl.style.cssText = 'background:linear-gradient(135deg,#f59e0b,#d97706);box-shadow:0 5px 14px rgba(245,158,11,0.4);padding:10px 8px;';
      tOl.innerHTML = '⛰️ Олимпиада РТ';
      tOl.onclick = () => { if (window.v63OpenOlympList) v63OpenOlympList(); };
      hub.appendChild(tOl);

      const tPort = document.createElement('div');
      tPort.id = 'v102_port_tile';
      tPort.className = 'v11_tile';
      tPort.style.cssText = 'background:linear-gradient(135deg,#8b5cf6,#6d28d9);box-shadow:0 5px 14px rgba(139,92,246,0.4);padding:10px 8px;';
      tPort.innerHTML = '🏆 Портфолио 3D';
      tPort.onclick = () => {
        const pBtn = Array.from(document.querySelectorAll('button, div')).find(el => /Портфолио/i.test((el.textContent || '').trim()) && el.id !== 'v102_port_tile');
        if (pBtn) pBtn.click();
      };
      hub.appendChild(tPort);
    }
  }, 250);
})();
