// Level 3: MEMZ (2016). Each payload scribbles straight onto the "screen", exactly as the original drew
// over the Windows desktop, so the damage piles up. Then a crash, and the rainbow cat boot screen.
Prank.add({
  id: 'memz',
  name: 'MEMZ',
  year: 2016,
  level: 'High',
  title: 'note.txt - Notepad',
  summary: 'Popups, error icons on the mouse, inverted colours, screen tunnels. After 90 seconds it crashes to a rainbow cat.',
  start(stage) {
    const SEARCHES = ['how to remove memz trojan virus', 'mcafee vs norton', 'how 2 remove a virus', 'virus.exe', 'how to get money',
      'minecraft hax download no virus', 'my computer is doing weird things wtf is happenin plz halp', 'dank memz', 'is illuminati real',
      'internet explorer is the best browser', 'bonzi buddy download free', 'how to send a virus to my friend', 'half life 3 release date', 'montage parody making program 2016'];
    const img = Object.fromEntries(['error', 'warning', 'folder', 'computer', 'globe', 'text', 'bin', 'calc', 'documents', 'start'].map((n) => [n, Icons.image(n)]));
    const canvas = stage.add('<canvas class="memz"></canvas>');
    const pointer = stage.add(`<div class="memz-cursor">${Icons.cursor}</div>`);
    const g = canvas.getContext('2d');
    const rand = (a, b) => a + Math.random() * (b - a);
    const any = (list) => list[Math.floor(Math.random() * list.length)];
    const mouse = { x: stage.width / 2, y: stage.height / 2 };
    let W, H, over = false, began = performance.now();
    const age = () => (performance.now() - began) / 1000;
    /** Interval that shrinks from slow to fast over `span` seconds. */
    const ramp = (slow, fast, from, span) => () => slow + (fast - slow) * Math.min(1, Math.max(0, (age() - from) / span));

    const text = (s, x, y, font, colour = '#000', align = 'left') => {
      g.font = `${font} "Segoe UI", Tahoma, "Liberation Sans", sans-serif`;
      g.fillStyle = colour; g.textAlign = align; g.fillText(s, x, y);
    };
    const wallpaper = () => {
      const sky = g.createRadialGradient(W * 0.72, H * 0.46, 0, W * 0.72, H * 0.46, W * 0.85);
      [[0, '#d8f4ff'], [0.06, '#6cc6f2'], [0.25, '#1576c4'], [0.6, '#083a78'], [1, '#031634']].forEach(([o, c]) => sky.addColorStop(o, c));
      g.fillStyle = sky; g.fillRect(0, 0, W, H);
      g.globalAlpha = 0.1; g.fillStyle = '#bfeaff';
      for (const s of [-0.5, -0.2, 0.05, 0.32]) {
        g.beginPath(); g.moveTo(W * 0.72, H * 0.44); g.lineTo(-20, H * (0.45 + s)); g.lineTo(-20, H * (0.62 + s * 1.3)); g.lineTo(W * 0.72, H * 0.48); g.fill();
      }
      g.globalAlpha = 1;
    };
    const desktop = () => {
      const dpr = window.devicePixelRatio || 1;
      W = stage.width; H = stage.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const own = stage.background;
      if (own) {
        const s = Math.max(W / own.naturalWidth, H / own.naturalHeight), w = own.naturalWidth * s, h = own.naturalHeight * s;
        g.drawImage(own, (W - w) / 2, (H - h) / 2, w, h);
      } else wallpaper();
      [['bin', 'Recycle Bin'], ['computer', 'This PC'], ['documents', 'Documents'], ['folder', 'Games'], ['globe', 'Internet'], ['text', 'todo.txt']]
        .forEach(([name, label], i) => { g.drawImage(img[name], 20, 14 + i * 84, 44, 44); text(label, 42, 74 + i * 84, '12px', '#fff', 'center'); });
      g.fillStyle = '#101820'; g.fillRect(0, H - 40, W, 40);
      g.drawImage(img.start, 15, H - 29, 18, 18);
      g.fillStyle = '#2b343d'; g.fillRect(48, H - 40, Math.min(300, W * 0.4), 40);
      text('Type here to search', 62, H - 16, '13px', '#c5ccd2');
      ['folder', 'globe', 'text'].forEach((n, i) => { if (W > 700) g.drawImage(img[n], 366 + i * 48, H - 32, 24, 24); });
      const now = new Date();
      text(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), W - 46, H - 23, '12px', '#fff', 'center');
      text(now.toLocaleDateString(), W - 46, H - 8, '12px', '#fff', 'center');
    };

    const frame = (x, y, w, h, title, name) => {
      g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 16; g.shadowOffsetY = 4;
      g.fillStyle = '#fff'; g.fillRect(x, y, w, h); g.restore();
      g.strokeStyle = '#1883d7'; g.strokeRect(x - 0.5, y - 0.5, w + 1, h + 1);
      if (name) g.drawImage(img[name], x + 8, y + 7, 16, 16);
      text(title, x + (name ? 30 : 10), y + 20, '12px');
      g.strokeStyle = '#000';
      g.beginPath(); g.moveTo(x + w - 27, y + 10); g.lineTo(x + w - 18, y + 19); g.moveTo(x + w - 18, y + 10); g.lineTo(x + w - 27, y + 19); g.stroke();
      if (w > 200) { g.strokeRect(x + w - 72.5, y + 10.5, 9, 9); g.beginPath(); g.moveTo(x + w - 118, y + 15.5); g.lineTo(x + w - 108, y + 15.5); g.stroke(); }
    };
    const place = (w, h) => [Math.round(rand(0, Math.max(10, W - w))), Math.round(rand(0, Math.max(10, H - h - 50)))];

    const notepad = (x, y, lines) => {
      const w = Math.min(720, W - 24), h = 330;
      x ??= (W - w) / 2; y ??= Math.max(10, H * 0.2);
      frame(x, y, w, h, lines ? 'note.txt - Notepad' : 'Untitled - Notepad', 'text');
      text('File    Edit    Format    View    Help', x + 10, y + 46, '12px');
      g.fillStyle = '#e4e4e4'; g.fillRect(x, y + 54, w, 1);
      let row = y + 74;
      for (const l of lines || []) {
        g.font = '14px Consolas, "Liberation Mono", monospace'; g.fillStyle = '#000'; g.textAlign = 'left';
        let part = '';
        for (const word of l.split(' ')) {
          if (g.measureText(part + word).width > w - 20) { g.fillText(part, x + 8, row); part = ''; row += 18; }
          part += `${word} `;
        }
        g.fillText(part, x + 8, row); row += 18;
      }
    };
    const browser = () => {
      const w = Math.min(780, W - 20), h = Math.min(460, H - 70), [x, y] = place(w, h), q = any(SEARCHES);
      frame(x, y, w, h, `${q} - Search`, 'globe');
      g.fillStyle = '#f1f3f4'; g.fillRect(x, y + 30, w, 38);
      g.fillStyle = '#fff'; g.fillRect(x + 96, y + 36, w - 120, 26);
      text('\u2190   \u2192   \u21bb', x + 14, y + 54, '16px', '#555');
      g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
      text(`search.example/search?q=${q.replaceAll(' ', '+')}`, x + 106, y + 53, '12px', '#333');
      text(q, x + 40, y + 102, '18px', '#222');
      g.strokeStyle = '#dfe1e5'; g.strokeRect(x + 28.5, y + 80.5, Math.min(520, w - 60), 32);
      text(`About ${Math.floor(rand(2, 900)).toLocaleString()},000 results (0.42 seconds)`, x + 30, y + 136, '12px', '#70757a');
      for (let i = 0; i < 4; i++) {
        const top = y + 168 + i * 72;
        text(any([`${q} - 10 easy steps`, `${q} (NOT CLICKBAIT)`, `Yahoo answers: ${q}??`, `${q} | forum thread [SOLVED]`]), x + 30, top, '18px', '#1a0dab');
        text('Many people have the same question. The first answer is to turn it off and on again.', x + 30, top + 22, '13px', '#4d5156');
      }
      g.restore();
    };
    const calculator = () => {
      const [x, y] = place(260, 340);
      frame(x, y, 260, 340, 'Calculator', 'calc');
      text(any(['0', '666', '1337', '80085', '3.141592']), x + 246, y + 84, '34px', '#000', 'right');
      ['%', 'CE', 'C', '\u00f7', '7', '8', '9', '\u00d7', '4', '5', '6', '\u2212', '1', '2', '3', '+', '\u00b1', '0', '.', '='].forEach((k, i) => {
        const cx = x + 4 + (i % 4) * 63, cy = y + 104 + Math.floor(i / 4) * 46;
        g.fillStyle = k === '=' ? '#8fc3ee' : '#f0f0f0'; g.fillRect(cx, cy, 61, 44);
        text(k, cx + 30, cy + 28, '16px', '#000', 'center');
      });
    };
    const console_ = () => {
      const w = Math.min(640, W - 20), [x, y] = place(w, 320);
      frame(x, y, w, 320, 'C:\\Windows\\system32\\cmd.exe');
      g.fillStyle = '#0c0c0c'; g.fillRect(x, y + 30, w, 290);
      g.font = '14px Consolas, "Liberation Mono", monospace'; g.fillStyle = '#ccc'; g.textAlign = 'left';
      ['Microsoft Windows [Version 10.0.14393]', '', 'C:\\Users\\User>_'].forEach((l, i) => g.fillText(l, x + 6, y + 48 + i * 17));
    };
    const message = () => {
      const [x, y] = place(280, 150);
      frame(x, y, 280, 150, 'lol');
      g.drawImage(img.warning, x + 22, y + 48, 32, 32);
      text('Still using this computer?', x + 68, y + 69, '12px');
      g.fillStyle = '#f0f0f0'; g.fillRect(x, y + 104, 280, 46);
      g.fillStyle = '#e1e1e1'; g.fillRect(x + 188, y + 115, 76, 24);
      g.strokeStyle = '#0078d7'; g.strokeRect(x + 188.5, y + 115.5, 75, 23);
      text('OK', x + 226, y + 131, '12px', '#000', 'center');
      stage.chime();
    };

    // Payloads. `self` copies device pixels, like BitBlt on the screen DC.
    const self = (sx, sy, sw, sh, dx, dy, dw, dh) => {
      const s = canvas.width / W;
      g.drawImage(canvas, sx * s, sy * s, sw * s, sh * s, dx, dy, dw, dh);
    };
    const tunnel = () => self(0, 0, W, H, 50, 50 * H / W, W - 100, H - 100 * H / W);
    const glitch = () => { const w = rand(80, 420), h = rand(60, 320); self(rand(0, W - w), rand(0, H - h), w, h, rand(-40, W - 80), rand(-40, H - 80), w, h); };
    const invert = () => { g.save(); g.globalCompositeOperation = 'difference'; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.restore(); };
    const stamp = (name, x, y) => g.drawImage(img[name], x - 16, y - 16, 32, 32);

    const jitter = { x: 0, y: 0 };
    const drawPointer = () => { pointer.style.transform = `translate(${mouse.x + jitter.x}px, ${mouse.y + jitter.y}px)`; };
    drawPointer();
    stage.on(stage.root, 'pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; drawPointer(); });
    stage.on(stage.root, 'pointerdown', (e) => { if (!over && age() > 12) { stamp('error', e.clientX, e.clientY); stage.chime(); } });
    stage.on(window, 'resize', () => {
      if (over) return;
      desktop();
      if (age() > 1.5) firstNote();
    });

    const firstNote = () => notepad(undefined, undefined, ['YOUR COMPUTER HAS BEEN FUCKED BY THE MEMZ TROJAN.', '',
      'Your computer won\'t boot up again,', 'so use it as long as you can!', '', ':D', '',
      'Trying to kill MEMZ will cause your system to be', 'destroyed instantly, so don\'t try it :D']);

    const stops = [];
    const from = (seconds, ms, fn) => stage.after(seconds * 1000, () => { if (over) return; fn(); stops.push(stage.every(ms, fn)); });
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

    Promise.all(Object.values(img).map((i) => i.decode())).then(() => {
      if (!stage.alive) return;
      began = performance.now();
      desktop();
      stage.after(1500, firstNote);
      from(9, ramp(8000, 2600, 9, 60), () => any([browser, browser, browser, calculator, console_, notepad])());
      from(14, 110, () => stamp('error', mouse.x + jitter.x, mouse.y + jitter.y));
      from(17, ramp(1300, 140, 17, 50), () => stamp(any(['error', 'warning']), rand(0, W), rand(0, H)));
      from(20, 60, () => { const r = Math.min(9, (age() - 18) / 5); jitter.x = rand(-r, r); jitter.y = rand(-r, r); drawPointer(); });
      from(27, ramp(2600, 500, 27, 40), () => stage.beep(any([220, 330, 440, 587, 784, 988]), 140, { type: any(['square', 'triangle']) }));
      from(38, ramp(900, 170, 38, 35), glitch);
      from(44, 6500, message);
      if (!calm) from(32, ramp(4500, 1400, 32, 40), invert);
      from(56, ramp(1500, 260, 56, 25), tunnel);
      stage.after(90000, crash);
    });

    const crash = async () => {
      over = true;
      stops.forEach((stop) => stop());
      canvas.remove(); pointer.remove();
      stage.root.style.cursor = 'none';
      const blue = stage.add(`<div class="bsod"><div><h1>:(</h1><p>Your PC ran into a problem and needs to restart. We're just collecting some error info, and then we'll restart for you.</p><p><b>0</b>% complete</p><small>If you call a support person, give them this info:<br>Stop code: CRITICAL PROCESS DIED</small></div></div>`);
      for (const n of [5, 20, 35, 60, 85, 100]) { await stage.wait(rand(700, 1500)); blue.querySelector('b').textContent = n; }
      await stage.wait(900);
      blue.remove();
      await stage.wait(2500);
      cat();
    };

    const cat = async () => {
      const screen = new TextScreen(stage);
      screen.cursor.visible = true;
      for (const line of ['Your computer has been trashed by the MEMZ trojan.', 'Now enjoy the Nyan Cat...']) {
        for (const ch of line) { screen.print(ch); stage.beep(1200, 8, { volume: 0.02 }); await stage.wait(55); }
        screen.print('\n');
        await stage.wait(500);
      }
      await stage.wait(1200);
      screen.cursor.visible = false;

      // 80x50 pixels: each cell's lower-half block shows two pixels at once.
      const HEAD = ['.K..........K.', 'KGK........KGK', 'KGGKKKKKKKKGGK', 'KGGGGGGGGGGGGK', 'KGGKGGGGGGKGGK', 'KGKGKGGGGKGKGK',
        'KPPGGGKKGGGPPK', 'KPPGKGKKGKGPPK', 'KGGGGKGGKGGGGK', '.KGGGGGGGGGGK.', '..KKKKKKKKKK..'];
      const INK = { K: 0, G: 7, P: 13 }, RAINBOW = [4, 12, 14, 10, 9, 5], NIGHT = 1;
      const px = new Uint8Array(80 * 50);
      const box = (x, y, w, h, c) => { for (let j = Math.max(0, y); j < Math.min(50, y + h); j++) for (let i = Math.max(0, x); i < Math.min(80, x + w); i++) px[j * 80 + i] = c; };
      const stars = Array.from({ length: 16 }, () => ({ x: rand(0, 80), y: Math.floor(rand(1, 49)), s: rand(0, 4) }));
      const TUNE = [392, 494, 587, 494, 440, 523, 659, 523, 392, 494, 587, 784, 740, 587, 440, 370];
      let n = 0;
      stage.every(110, () => {
        n++;
        const bob = n % 6 < 3 ? 0 : 1, top = 16 + bob;
        px.fill(NIGHT);
        for (const s of stars) {
          s.x = (s.x + 78) % 80;
          const r = (n + s.s) % 4 | 0, x = Math.floor(s.x);
          if (r < 1) box(x, s.y, 1, 1, 15);
          else { box(x - r, s.y, 1, 1, 15); box(x + r, s.y, 1, 1, 15); box(x, s.y - r, 1, 1, 15); box(x, s.y + r, 1, 1, 15); }
        }
        for (let x = 0; x < 34; x += 6) RAINBOW.forEach((c, i) => box(x, 17 + i * 2 + ((x / 6 + (n >> 1)) % 2), 6, 2, c));
        const step = n % 4 < 2 ? 0 : 1;
        for (const x of [32, 37, 46, 51]) { box(x + step, top + 15, 4, 3, 0); box(x + step + 1, top + 15, 2, 2, 7); }
        box(26, top + 6 - step * 2, 6, 3, 0); box(27, top + 7 - step * 2, 5, 1, 7);
        box(31, top, 24, 16, 0); box(32, top + 1, 22, 14, 6); box(34, top + 3, 18, 10, 14);
        for (const [x, y] of [[36, 5], [41, 4], [39, 8], [36, 11], [43, 11], [45, 6]]) box(x, top + y, 2, 1, 6);
        HEAD.forEach((row, j) => [...row].forEach((c, i) => { if (c !== '.') px[(top + 4 + j) * 80 + 47 + i + step] = INK[c]; }));
        for (let c = 0; c < 2000; c++) {
          const y = Math.floor(c / 80), x = c % 80;
          screen.chars[c] = 0xdc;
          screen.attrs[c] = px[y * 160 + x] << 4 | px[y * 160 + 80 + x];
        }
        screen.dirty = true;
        stage.beep(TUNE[n % TUNE.length], 85, { volume: 0.025 });
      });
    };
  },
});
