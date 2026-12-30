// The menu, routing (#id), fullscreen, and the prank's start and end.
(() => {
  const body = document.body, $ = (id) => document.getElementById(id);
  const menu = $('menu'), list = $('list'), root = $('stage'), hint = $('hint'), setup = $('setup');
  const canFullscreen = document.fullscreenEnabled;
  const homeTitle = document.title;
  const picker = $('background'), pickText = $('background-text'), pickNote = $('background-note'), pickRemove = $('background-remove');
  let background = null; // kept in memory only: it is gone when the tab closes
  let stage = null, screen = null, revealed = false, hintTimer = 0, wake = null;

  const ordered = ['cascade', 'blaster', 'memz', 'petya', 'wannacry'].map((id) => Prank.screens.find((s) => s.id === id));
  list.innerHTML = ordered.map((s, i) => `<li style="--n:${i + 1}"><a href="#${s.id}">
    <span class="danger"><b>${i + 1}</b>${s.level}</span>
    <img src="img/${s.id}.webp" alt="" width="640" height="400">
    <span class="info"><strong>${s.name}</strong><em>${s.year}</em><span>${s.summary}</span></span>
    <span class="tape" aria-hidden="true"></span></a></li>`).join('');

  const goFullscreen = () => document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
  const hideHint = () => { clearTimeout(hintTimer); hint.hidden = true; };
  const showHint = () => {
    hint.hidden = false;
    clearTimeout(hintTimer);
    hintTimer = setTimeout(hideHint, 7000);
  };
  const back = () => { location.hash = ''; };
  const option = (name) => setup.elements[name].value;
  const newStage = () => { stage?.destroy(); stage = new Prank.Stage(root, { sound: setup.elements.sound.checked, background }); };

  // Keep the display awake only while a prank is running.
  const keepAwake = () => {
    const owner = screen;
    navigator.wakeLock?.request('screen').then((w) => { if (screen === owner) wake = w; else w.release(); }, () => {});
  };
  const letSleep = () => { wake?.release().catch(() => {}); wake = null; };

  const play = () => {
    newStage();
    document.title = screen.title;
    screen.start(stage);
    const seconds = Number(option('reveal'));
    if (seconds) stage.after(seconds * 1000, reveal);
  };
  const reveal = () => {
    if (!screen || revealed) return;
    revealed = true;
    hideHint();
    newStage();
    Desktop.reveal(stage, option('look'), screen.name, back);
  };

  /** From the desktop to the virus, either in full view or in one cut. */
  const begin = async (desktop) => {
    if (option('intro') === 'yes') await Desktop.infect(stage, desktop, screen.id);
    play();
  };
  const watchDesktop = () => {
    newStage();
    document.title = 'Desktop';
    const desktop = Desktop.show(stage, option('look'));
    stage.after(4000, () => begin(desktop));
  };

  /** Shows a quiet desktop. Once nobody has touched anything for 3 seconds, the next touch starts the virus. */
  const waitForTouch = () => {
    newStage();
    document.title = 'Desktop';
    const desktop = Desktop.show(stage, option('look'));
    let armed = false, started = false, timer = 0;
    const settle = () => { stage.cancel(timer); timer = stage.after(3000, () => { armed = true; }); };
    const touched = (e) => {
      if (started || hint.contains(e.target) || ['Escape', 'F11'].includes(e.key)) return;
      if (e.type === 'pointermove' && !e.movementX && !e.movementY) return;
      if (!armed) { settle(); return; }
      started = true;
      stage.after(700, () => begin(desktop));
    };
    for (const type of ['pointermove', 'pointerdown', 'keydown', 'wheel']) stage.on(window, type, touched, { passive: true });
    stage.on(document, 'fullscreenchange', settle);
    settle();
  };

  const route = () => {
    screen = ordered.find((s) => `#${s.id}` === location.hash) || null;
    revealed = false;
    stage?.destroy();
    stage = null;
    hideHint();
    letSleep();
    menu.hidden = Boolean(screen);
    root.hidden = !screen;
    body.classList.toggle('playing', Boolean(screen));
    if (!screen) {
      document.title = homeTitle;
      if (document.fullscreenElement) document.exitFullscreen();
      return;
    }
    keepAwake();
    if (option('begin') === 'touch') waitForTouch();
    else if (option('intro') === 'yes') watchDesktop();
    else play();
    if (!document.fullscreenElement && !(setup.elements.auto.checked && canFullscreen)) showHint();
  };

  if (!canFullscreen) {
    setup.elements.auto.closest('label').hidden = true;
    $('hint-full').hidden = true;
  }

  // Remember the choices in this browser.
  try {
    const saved = JSON.parse(localStorage.getItem('setup') || '{}');
    for (const name of ['look', 'begin', 'intro', 'reveal']) {
      const values = [...setup.querySelectorAll(`[name=${name}], [name=${name}] option`)].map((i) => i.value);
      if (values.includes(saved[name])) setup.elements[name].value = saved[name];
    }
    for (const name of ['auto', 'sound']) if (typeof saved[name] === 'boolean') setup.elements[name].checked = saved[name];
  } catch { /* private mode, or nothing saved */ }
  setup.addEventListener('submit', (e) => e.preventDefault());
  setup.addEventListener('change', () => {
    const now = { look: option('look'), begin: option('begin'), intro: option('intro'), reveal: option('reveal'), auto: setup.elements.auto.checked, sound: setup.elements.sound.checked };
    try { localStorage.setItem('setup', JSON.stringify(now)); } catch { /* private mode */ }
  });

  const setBackground = (image, note = '') => {
    if (background) URL.revokeObjectURL(background.src);
    background = image;
    pickText.textContent = image ? 'Change background image' : 'Use custom background image';
    pickRemove.hidden = !image;
    const thumb = $('background-thumb');
    thumb.hidden = !image;
    if (image) thumb.src = image.src; else thumb.removeAttribute('src');
    pickNote.textContent = note;
  };
  picker.addEventListener('change', async () => {
    const file = picker.files[0];
    picker.value = '';
    if (!file) return;
    const image = new Image();
    image.src = URL.createObjectURL(file);
    try { await image.decode(); setBackground(image); }
    catch { URL.revokeObjectURL(image.src); pickNote.textContent = 'That file could not be opened as an image. Try a JPG or PNG.'; }
  });
  pickRemove.addEventListener('click', () => { setBackground(null); picker.focus(); });

  list.addEventListener('click', (e) => { if (e.target.closest('a') && setup.elements.auto.checked && canFullscreen) goFullscreen(); });
  $('hint-full').addEventListener('click', goFullscreen);
  $('hint-back').addEventListener('click', back);
  document.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement) hideHint();
    else if (stage && !revealed) showHint();
  });
  // Runs before the screens see the key. F only counts while the hint is up, so typing still works.
  window.addEventListener('keydown', (e) => {
    if (!stage) return;
    if (e.key === 'Escape' && !document.fullscreenElement) back();
    else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.stopImmediatePropagation(); e.preventDefault(); reveal(); }
    else if (!hint.hidden && canFullscreen && e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey && !/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) {
      e.stopImmediatePropagation(); e.preventDefault(); goFullscreen();
    }
  }, true);
  root.addEventListener('contextmenu', (e) => e.preventDefault());
  window.addEventListener('hashchange', route);
  route();
})();
