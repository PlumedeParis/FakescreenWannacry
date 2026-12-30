// Three made-up desktops (no real system is copied), and the "You got pranked!" reveal that opens on them.
window.Desktop = (() => {
  const ICONS = [['folder', 'Files'], ['documents', 'Work'], ['globe', 'Internet'], ['text', 'Notes'], ['bin', 'Trash']];
  const WORDS = {
    en: {
      title: 'You got pranked!', body: (v) => `That was a fake ${v}.`, safe: 'It was only a web page. Nothing was installed, encrypted or sent. This computer is fine.', ok: 'Phew, OK',
    },
    fr: {
      title: 'Tu t\u2019es fait avoir !', body: (v) => `C\u2019\u00e9tait un faux ${v}.`, safe: 'Ce n\u2019\u00e9tait qu\u2019une page web. Rien n\u2019a \u00e9t\u00e9 install\u00e9, chiffr\u00e9 ni envoy\u00e9. Cet ordinateur va bien.', ok: 'Ouf, OK',
    },
    es: {
      title: '\u00a1Has ca\u00eddo en la broma!', body: (v) => `Era un ${v} falso.`, safe: 'Solo era una p\u00e1gina web. No se ha instalado, cifrado ni enviado nada. Este ordenador est\u00e1 bien.', ok: 'Uf, vale',
    },
  };
  const words = () => WORDS[(navigator.language || 'en').slice(0, 2)] || WORDS.en;
  const time = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  /** Draws the desktop. theme: retro | modern | dock */
  const show = (stage, theme) => {
    const icons = ICONS.map(([icon, label]) => `<button class="d-icon">${Icons[icon]}<span>${label}</span></button>`).join('');
    const apps = ['folder', 'globe', 'text', 'calc'].map((n) => `<i>${Icons[n]}</i>`).join('');
    const bar = {
      retro: '<div class="d-bar"><button class="d-menu">Menu</button><time></time></div>',
      modern: `<div class="d-bar"><i class="d-dots"></i>${apps}<time></time></div>`,
      dock: `<div class="d-top"><b>Desktop</b><span>File</span><span>Edit</span><span>View</span><time></time></div><div class="d-bar">${apps}</div>`,
    }[theme];
    const el = stage.add(`<div class="desktop ${theme}${stage.background ? ' custom' : ''}">${stage.wallpaper()}<div class="d-icons">${icons}</div>${bar}</div>`);
    const tick = () => { el.querySelector('time').textContent = time(); };
    tick();
    stage.every(5000, tick);
    stage.on(el, 'pointerdown', (e) => {
      el.querySelectorAll('.d-icon.on').forEach((i) => i.classList.remove('on'));
      e.target.closest('.d-icon')?.classList.add('on');
    });
    return el;
  };

  // What happens on the desktop in the seconds before each virus takes over the screen.
  const EFFECTS = {
    // The icon labels lose their letters.
    async cascade(stage, el) {
      const letters = [...el.querySelectorAll('.d-icon span')].flatMap((label) => {
        label.innerHTML = [...label.textContent].map((c) => `<i>${c}</i>`).join('');
        return [...label.children];
      }).sort(() => Math.random() - 0.5);
      for (const letter of letters) {
        const drop = stage.height - letter.getBoundingClientRect().bottom - 6;
        letter.style.transition = `transform ${300 + drop * 0.7}ms cubic-bezier(.5,0,1,.6)`;
        letter.style.transform = `translateY(${drop}px)`;
        stage.beep(90 + Math.random() * 120, 6);
        await stage.wait(110);
      }
      await stage.wait(900);
    },
    // Everything stops responding.
    async blaster(stage, el) {
      el.classList.add('frozen');
      await stage.wait(2600);
      stage.chime();
    },
    async memz(stage, el) {
      for (let i = 0; i < 22; i++) {
        const icon = stage.add(`<div class="d-stamp">${Icons[i % 3 ? 'error' : 'warning']}</div>`, el);
        icon.style.left = `${Math.random() * 92}%`;
        icon.style.top = `${Math.random() * 88}%`;
        if (i % 4 === 0) stage.chime();
        await stage.wait(Math.max(50, 380 - i * 20));
      }
    },
    async petya(stage, el) {
      el.classList.add('frozen');
      await stage.wait(2200);
      stage.add('<div class="d-off"></div>', el);
      await stage.wait(2400);
    },
    // The files lock one after another.
    async wannacry(stage, el) {
      for (const icon of el.querySelectorAll('.d-icon')) {
        icon.classList.add('on');
        await stage.wait(420);
        icon.innerHTML = `${Icons.blank}<span>${icon.textContent}<wbr>.WNCRY</span>`;
        stage.beep(300, 40);
        await stage.wait(180);
      }
      await stage.wait(900);
    },
  };

  /** Plays the visible start: a program opens by itself, then the virus gets to work on the desktop. */
  const infect = async (stage, el, id) => {
    const win = stage.add(`<div class="d-window d-run"><div class="d-title">free_game.exe</div>
      <div class="d-body"><p>Starting...</p><div class="d-progress"><i></i></div></div></div>`, el);
    win.style.left = `${Math.max(8, (stage.width - win.offsetWidth) / 2)}px`;
    win.style.top = `${stage.height * 0.36}px`;
    await stage.wait(2600);
    win.remove();
    await stage.wait(500);
    await EFFECTS[id](stage, el);
  };

  const confetti = (stage, el) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = stage.add('<canvas class="d-confetti"></canvas>', el), g = canvas.getContext('2d');
    const W = canvas.width = stage.width, H = canvas.height = stage.height;
    const bits = Array.from({ length: 160 }, (_, i) => ({
      x: Math.random() * W, y: -Math.random() * H, v: 2 + Math.random() * 3, a: Math.random() * 6, s: 6 + Math.random() * 7,
      c: ['#ffcf00', '#ff4d3d', '#2fb8ff', '#46c764', '#ffffff'][i % 5],
    }));
    stage.frame(() => {
      g.clearRect(0, 0, W, H);
      for (const b of bits) {
        b.y += b.v; b.a += 0.06;
        g.save(); g.translate(b.x + Math.sin(b.a) * 14, b.y); g.rotate(b.a);
        g.fillStyle = b.c; g.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2); g.restore();
      }
    });
  };

  /** The end of the prank: back to the desktop, with the truth in a window. */
  const reveal = (stage, theme, virus, done) => {
    const w = words(), el = show(stage, theme);
    confetti(stage, el);
    const win = stage.add(`<div class="d-window" role="alertdialog" aria-labelledby="d-title" aria-describedby="d-text">
      <div class="d-title">${w.title}<button aria-label="${w.ok}">\u2715</button></div>
      <div class="d-body"><h2 id="d-title">${w.title}</h2><p id="d-text"><b>${w.body(virus)}</b> ${w.safe}</p><button class="d-ok">${w.ok}</button></div>
    </div>`, el);
    const place = () => {
      win.style.left = `${Math.max(8, (stage.width - win.offsetWidth) / 2)}px`;
      win.style.top = `${Math.max(36, (stage.height - win.offsetHeight) * 0.42)}px`;
    };
    place();
    stage.on(window, 'resize', place);
    stage.draggable(win, win.querySelector('.d-title'));
    win.querySelectorAll('button').forEach((b) => stage.on(b, 'click', done));
    // Someone may be hammering the keyboard: wait a moment before Enter can dismiss it.
    stage.after(1200, () => win.querySelector('.d-ok').focus());
    [523, 659, 784, 1047].forEach((f, i) => stage.beep(f, i === 3 ? 320 : 100, { type: 'triangle', volume: 0.14, delay: i * 120 }));
    document.title = w.title;
  };

  return { show, infect, reveal };
})();
