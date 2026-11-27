(function(){
  if (window.__v77Loaded) return;
  window.__v77Loaded = true;

  const CLOUD_URL = 'https://ntfy.sh';

  window.v77PushNotesToCloud = function(notesArr) {
    const bodyText = notesArr.length
      ? notesArr.map((t, i) => `${i + 1}. ${t}`).join('\n')
      : '(Блокнот очищен)';
    try {
      fetch(CLOUD_URL, {
        method: 'POST',
        headers: { 'Title': 'Znanie 3D Notes' },
        body: bodyText
      }).catch(() => {});
    } catch (_) {}
  };

  // Автоматически выгружаем список в облако при каждом нажатии Enter / ➕
  const origAdd = window.v73AddNote;
  window.v73AddNote = function() {
    if (origAdd) origAdd();
    const notes = JSON.parse(localStorage.getItem('z3d_bug_notes') || '[]');
    window.v77PushNotesToCloud(notes);
  };

  // Также синхронизируем с облаком при удалении записей родителем по паролю 1908
  const origAct = window.v73ParentAction;
  window.v73ParentAction = function(act) {
    if (origAct) origAct(act);
    if (act === 'clear') window.v77PushNotesToCloud([]);
  };
})();
