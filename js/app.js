// The menu, routing (#id), and fullscreen.
(() => {
  const body = document.body;
  const menu = document.getElementById('menu'), list = document.getElementById('list');
  const root = document.getElementById('stage'), hint = document.getElementById('hint');
  const auto = document.getElementById('auto'), sound = document.getElementById('sound');
  const canFullscreen = document.fullscreenEnabled;
  const homeTitle = document.title;
  let stage = null, hintTimer = 0, wake = null;

  const ordered = ['cascade', 'blaster', 'memz', 'petya', 'wannacry'].map((id) => Prank.screens.find((s) => s.id === id));
  list.innerHTML = ordered.map((s, i) => `<li style="--n:${i + 1}"><a href="#${s.id}">
    <span class="danger"><b>${i + 1}</b>${s.level}</span>
    <img src="img/${s.id}.webp" alt="" width="640" height="400">
    <span class="info"><strong>${s.name}</strong><em>${s.year}</em><span>${s.summary}</span></span>
    <span class="tape" aria-hidden="true"></span></a></li>`).join('');

  const goFullscreen = () => document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
  const showHint = () => {
    hint.hidden = false;
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => { hint.hidden = true; }, 7000);
  };
  const hideHint = () => { clearTimeout(hintTimer); hint.hidden = true; };

  const route = () => {
    const screen = ordered.find((s) => `#${s.id}` === location.hash);
    stage?.destroy();
    stage = null;
    hideHint();
    menu.hidden = Boolean(screen);
    root.hidden = !screen;
    body.classList.toggle('playing', Boolean(screen));
    document.title = screen ? screen.title : homeTitle;
    if (!screen) {
      wake?.release().catch(() => {});
      wake = null;
      if (document.fullscreenElement) document.exitFullscreen();
      return;
    }
    stage = new Prank.Stage(root, { sound: sound.checked });
    screen.start(stage);
    // Keep the display from sleeping before the victim walks past.
    navigator.wakeLock?.request('screen').then((w) => { wake = w; }, () => {});
    if (!document.fullscreenElement && !(auto.checked && canFullscreen)) showHint();
  };
  const back = () => { location.hash = ''; };

  if (!canFullscreen) {
    auto.closest('label').hidden = true;
    document.getElementById('hint-full').hidden = true;
  }
  for (const [box, key] of [[auto, 'auto'], [sound, 'sound']]) {
    try { const saved = localStorage.getItem(key); if (saved) box.checked = saved === '1'; } catch { /* private mode */ }
    box.addEventListener('change', () => { try { localStorage.setItem(key, box.checked ? '1' : '0'); } catch { /* private mode */ } });
  }

  list.addEventListener('click', (e) => { if (e.target.closest('a') && auto.checked && canFullscreen) goFullscreen(); });
  document.getElementById('hint-full').addEventListener('click', goFullscreen);
  document.getElementById('hint-back').addEventListener('click', back);
  document.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement) hideHint();
    else if (stage) showHint();
  });
  // Runs before the screens see the key. F only counts while the hint is up, so typing still works.
  window.addEventListener('keydown', (e) => {
    if (!stage) return;
    if (e.key === 'Escape' && !document.fullscreenElement) back();
    else if (!hint.hidden && canFullscreen && e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey && !/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) {
      e.stopImmediatePropagation(); e.preventDefault(); goFullscreen();
    }
  }, true);
  root.addEventListener('contextmenu', (e) => e.preventDefault());
  window.addEventListener('hashchange', route);
  route();
})();
