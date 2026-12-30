// Shared plumbing: the screen registry, and a Stage that cleans up after itself.
window.Prank = (() => {
  const screens = [];
  let audio = null;

  /** Everything a screen starts through its Stage is stopped by stage.destroy(). */
  class Stage {
    constructor(root, { sound, background = null }) {
      this.root = root;
      this.sound = sound;
      this.background = background; // the visitor's own wallpaper, as a loaded <img>, or null
      this.abort = new AbortController();
      this.timers = new Set();
      this.alive = true;
    }

    get width() { return this.root.clientWidth; }
    get height() { return this.root.clientHeight; }

    after(ms, fn) {
      const id = setTimeout(() => { this.timers.delete(id); fn(); }, ms);
      this.timers.add(id);
      return id;
    }
    wait(ms) { return new Promise((resolve) => this.after(ms, resolve)); }
    cancel(id) { clearTimeout(id); this.timers.delete(id); }

    /** Repeats fn; the delay may be a function so effects can speed up over time. */
    every(ms, fn) {
      let current;
      const next = () => {
        current = this.after(typeof ms === 'function' ? ms() : ms, () => { fn(); if (!stopped) next(); });
      };
      let stopped = false;
      next();
      return () => { stopped = true; this.cancel(current); };
    }

    frame(fn) {
      const loop = (t) => { if (!this.alive) return; fn(t); requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    }

    on(target, type, fn, options = {}) {
      target.addEventListener(type, fn, { ...options, signal: this.abort.signal });
    }

    /** Parses HTML, appends its single root element, and returns it. */
    add(html, parent = this.root) {
      const t = document.createElement('template');
      t.innerHTML = html.trim();
      return parent.appendChild(t.content.firstElementChild);
    }

    /** The custom wallpaper as HTML, or the given fallback. */
    wallpaper(fallback = '') {
      return this.background ? `<img class="custom-wallpaper" src="${this.background.src}" alt="" draggable="false">` : fallback;
    }

    beep(freq = 800, ms = 120, { type = 'square', volume = 0.04, delay = 0 } = {}) {
      if (!this.sound || !this.alive) return;
      try {
        audio ??= new AudioContext();
        if (audio.state === 'suspended') audio.resume();
        const start = audio.currentTime + delay / 1000;
        const osc = audio.createOscillator();
        const gain = audio.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(volume, start);
        gain.gain.setTargetAtTime(0, start + ms / 1000, 0.008);
        osc.connect(gain).connect(audio.destination);
        osc.start(start);
        osc.stop(start + ms / 1000 + 0.08);
      } catch { /* no audio available: stay silent */ }
    }

    /** The two-tone "something is wrong" chime. */
    chime() {
      this.beep(520, 90, { type: 'triangle', volume: 0.16 });
      this.beep(390, 220, { type: 'triangle', volume: 0.16, delay: 110 });
    }

    /** Lets a window be dragged by its title bar. */
    draggable(win, handle) {
      this.on(handle, 'pointerdown', (e) => {
        if (e.target.closest('button')) return;
        const box = win.getBoundingClientRect();
        const dx = e.clientX - box.left, dy = e.clientY - box.top;
        handle.setPointerCapture(e.pointerId);
        const move = (m) => {
          win.style.left = `${m.clientX - dx}px`;
          win.style.top = `${Math.max(0, m.clientY - dy)}px`;
        };
        handle.addEventListener('pointermove', move);
        handle.addEventListener('lostpointercapture', () => handle.removeEventListener('pointermove', move), { once: true });
      });
    }

    destroy() {
      this.alive = false;
      this.abort.abort();
      this.timers.forEach(clearTimeout);
      this.timers.clear();
      this.root.replaceChildren();
      this.root.removeAttribute('style');
    }
  }

  return { screens, Stage, add: (screen) => screens.push(screen) };
})();
