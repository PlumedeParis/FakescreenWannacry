// Level 2: Blaster (2003). Windows XP announces it will shut down in 60 seconds, reboots, and does it again.
Prank.add({
  id: 'blaster',
  name: 'Blaster',
  year: 2003,
  level: 'Moderate',
  title: 'System Shutdown',
  summary: 'Windows XP counts down 60 seconds, restarts, and starts counting again. Forever.',
  start(stage) {
    const icon = (name, label) => `<button class="xp-icon">${Icons[name]}<span>${label}</span></button>`;
    const WALLPAPER = `<svg class="xp-wallpaper" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#2a63c9"/><stop offset=".38" stop-color="#6fa3ea"/><stop offset=".68" stop-color="#d3e6fa"/></linearGradient>
        <linearGradient id="far" x2="1" y2=".6"><stop stop-color="#5f9433"/><stop offset=".5" stop-color="#86b944"/><stop offset="1" stop-color="#4c842c"/></linearGradient>
        <linearGradient id="near" x2=".7" y2="1"><stop stop-color="#93c44b"/><stop offset=".45" stop-color="#6fa838"/><stop offset="1" stop-color="#37691d"/></linearGradient>
        <linearGradient id="fade" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".15"/><stop offset=".3" stop-color="#fff"/><stop offset=".62" stop-color="#fff" stop-opacity=".8"/><stop offset=".72" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <mask id="band"><rect width="1600" height="1000" fill="url(#fade)"/></mask>
        <filter id="clouds" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".0022 .0062" numOctaves="6" seed="11"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3.600 0 0 0 -1.750"/></filter>
        <filter id="grass" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".05 .16" numOctaves="4" seed="4"/><feColorMatrix values="0 0 0 0 .1  0 0 0 0 .22  0 0 0 0 .02  0 .9 0 0 -.28"/><feComposite in2="SourceGraphic" operator="in"/></filter>
      </defs>
      <rect width="1600" height="1000" fill="url(#sky)"/>
      <g mask="url(#band)"><rect width="1600" height="1000" filter="url(#clouds)"/></g>
      <path d="M0 742q300-70 620-30t980-66v354H0z" fill="url(#far)"/>
      <path d="M0 850c260-170 560-232 820-196 300 42 560 150 780 176v170H0z" fill="url(#near)"/>
      <path d="M0 850c260-170 560-232 820-196 300 42 560 150 780 176v170H0z" filter="url(#grass)"/>
    </svg>`;

    const screen = (html) => { stage.root.replaceChildren(); return stage.add(html); };

    const desktop = (delay) => {
      const el = screen(`<div class="xp">${stage.wallpaper(WALLPAPER)}
        <div class="xp-icons">${icon('documents', 'My Documents')}${icon('computer', 'My Computer')}${icon('globe', 'Internet')}${icon('folder', 'Photos')}${icon('text', 'homework.txt')}</div>
        <div class="xp-bin">${icon('bin', 'Recycle Bin')}</div>
        <div class="xp-taskbar"><button class="xp-start">${Icons.start}start</button><span class="xp-tray"></span></div>
      </div>`);
      const clock = () => { const c = el.querySelector('.xp-tray'); if (c) c.textContent = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); };
      clock();
      const stopClock = stage.every(5000, clock);
      el.addEventListener('pointerdown', (e) => {
        el.querySelectorAll('.xp-icon.on').forEach((i) => i.classList.remove('on'));
        e.target.closest('.xp-icon')?.classList.add('on');
      });
      stage.after(delay, () => shutdownDialog(el, stopClock));
    };

    const shutdownDialog = (el, stopClock) => {
      stage.chime();
      const win = stage.add(`<div class="xp-window" role="alertdialog" aria-label="System Shutdown">
        <div class="xp-title">System Shutdown</div>
        <div class="xp-body">
          <div class="xp-row">${Icons.error}<p>This system is shutting down. Please save all work in progress and log off. Any unsaved changes will be lost. This shutdown was initiated by NT AUTHORITY\\SYSTEM</p></div>
          <p class="xp-count">Time before shutdown : <b>00:01:00</b></p>
          <fieldset><legend>Message</legend><div>Windows must now restart because the Remote Procedure Call (RPC) service terminated unexpectedly</div></fieldset>
        </div></div>`, el);
      stage.draggable(win, win.querySelector('.xp-title'));
      const ends = performance.now() + 60000, out = win.querySelector('b');
      const stop = stage.every(200, () => {
        const left = Math.max(0, Math.ceil((ends - performance.now()) / 1000));
        out.textContent = left === 60 ? '00:01:00' : `00:00:${String(left).padStart(2, '0')}`;
        if (!left) { stop(); stopClock(); reboot(); }
      });
    };

    const reboot = async () => {
      screen('<div class="xp-blue"><p>Windows is shutting down...</p></div>');
      await stage.wait(4000);
      screen('<div class="xp-black"></div>');
      await stage.wait(2200);
      screen('<div class="xp-black"><div class="xp-boot"><strong>Windows<sup>xp</sup></strong><div class="xp-progress"><i></i></div></div></div>');
      await stage.wait(7500);
      screen('<div class="xp-black"></div>');
      await stage.wait(900);
      screen('<div class="xp-blue"><p class="xp-welcome">welcome</p></div>');
      await stage.wait(2800);
      desktop(6000);
    };

    desktop(3500);
  },
});
