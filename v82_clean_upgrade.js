(function(){
  const CUR_VER = '99.0';
  const prevVer = localStorage.getItem('z3d_app_ver');
  if (prevVer !== CUR_VER) {
    try {
      if (window.caches && caches.keys) {
        caches.keys().then(keys => keys.forEach(k => caches.delete(k)));
      }
    } catch (_) {}

    // Сохраняем ВСЕ ключи семейного кода (kid_room, p_room, z3d_room, znanie_room) и прогресс при обновлении!
    const keepPrefixes = ['znanie_', 'z3d_', 'kid_room', 'p_room', 'family_', 'room'];
    try {
      Object.keys(localStorage).forEach(k => {
        if (!keepPrefixes.some(p => k.startsWith(p))) {
          localStorage.removeItem(k);
        }
      });
    } catch (_) {}

    localStorage.setItem('z3d_app_ver', CUR_VER);
  }
})();
