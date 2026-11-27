(function(){
  if (window.__v104RockSolid) return;
  window.__v104RockSolid = true;

  // Жёсткий CSS без таймерной перестройки DOM — экран стоит абсолютно неподвижно!
  const st = document.createElement('style');
  st.textContent = `
    #v22_subjects_list {
      display: none !important;
      height: 0 !important;
      overflow: hidden !important;
      margin: 0 !important;
      padding: 0 !important;
    }
    #v11_hub {
      display: grid !important;
      grid-template-columns: 1fr 1fr !important;
      gap: 8px !important;
      padding: 8px 12px 4px !important;
      margin: 0 !important;
      box-sizing: border-box !important;
      width: 100% !important;
    }
    #v100_subjects_grid {
      display: flex !important;
      flex-direction: column !important;
      gap: 10px !important;
      padding: 6px 12px 130px !important;
      margin: 0 !important;
      box-sizing: border-box !important;
      width: 100% !important;
    }
  `;
  document.documentElement.appendChild(st);
})();
