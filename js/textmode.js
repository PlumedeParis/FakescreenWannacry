// An 80x25 VGA text mode, drawn from the real 8x16 ROM font in 9-dot cells (720x400).
window.TextScreen = (() => {
  const PALETTE = ['000000', '0000aa', '00aa00', '00aaaa', 'aa0000', 'aa00aa', 'aa5500', 'aaaaaa',
    '555555', '5555ff', '55ff55', '55ffff', 'ff5555', 'ff55ff', 'ffff55', 'ffffff']
    .map((h) => { const n = parseInt(h, 16); return 0xff000000 | (n & 255) << 16 | (n & 0xff00) | n >> 16; });
  const FONT = Uint8Array.from(atob(window.VGA_FONT), (c) => c.charCodeAt(0));
  const COLS = 80, ROWS = 25, CW = 9, CH = 16;

  return class TextScreen {
    constructor(stage) {
      this.stage = stage;
      this.chars = new Uint8Array(COLS * ROWS).fill(32);
      this.attrs = new Uint8Array(COLS * ROWS).fill(7);
      this.cursor = { x: 0, y: 0, visible: false };
      this.dirty = true;
      this.canvas = stage.add('<canvas class="textmode"></canvas>');
      this.native = new OffscreenCanvas(COLS * CW, ROWS * CH);
      this.image = new ImageData(COLS * CW, ROWS * CH);
      this.pixels = new Uint32Array(this.image.data.buffer);
      // Integer upscale first, smooth resize second: crisp dots with even widths.
      this.big = new OffscreenCanvas(COLS * CW * 3, ROWS * CH * 3);
      stage.on(window, 'resize', () => { this.dirty = true; });
      let blink = false;
      stage.frame((t) => {
        const on = this.cursor.visible && t % 533 < 267;
        if (on !== blink) { blink = on; this.dirty = true; }
        if (this.dirty) { this.dirty = false; this.paint(blink); }
      });
    }

    clear(attr = 7) {
      this.chars.fill(32);
      this.attrs.fill(attr);
      this.cursor.x = this.cursor.y = 0;
      this.dirty = true;
    }

    /** Characters are code page 437 byte values. */
    put(x, y, text, attr) {
      for (let i = 0; i < text.length && x + i < COLS; i++) {
        const c = y * COLS + x + i;
        this.chars[c] = text.charCodeAt(i);
        if (attr !== undefined) this.attrs[c] = attr;
      }
      this.dirty = true;
    }

    /** Teletype output at the cursor, with wrapping and scrolling. */
    print(text) {
      for (const ch of text) {
        if (ch === '\n') { this.cursor.x = 0; this.cursor.y++; }
        else if (ch === '\b') { if (this.cursor.x) this.put(--this.cursor.x, this.cursor.y, ' '); }
        else { this.put(this.cursor.x++, this.cursor.y, ch); if (this.cursor.x === COLS) { this.cursor.x = 0; this.cursor.y++; } }
        if (this.cursor.y === ROWS) { this.scroll(); this.cursor.y--; }
      }
      this.dirty = true;
    }

    scroll() {
      this.chars.copyWithin(0, COLS); this.chars.fill(32, COLS * (ROWS - 1));
      this.attrs.copyWithin(0, COLS); this.attrs.fill(7, COLS * (ROWS - 1));
    }

    paint(cursorOn) {
      const { pixels, chars, attrs } = this, stride = COLS * CW;
      for (let c = 0; c < chars.length; c++) {
        const glyph = chars[c], fg = PALETTE[attrs[c] & 15], bg = PALETTE[attrs[c] >> 4];
        const left = (c % COLS) * CW, top = Math.floor(c / COLS) * CH;
        const extend = glyph >= 0xb0 && glyph <= 0xdf; // block and line glyphs fill the 9th dot
        for (let r = 0; r < CH; r++) {
          const bits = FONT[glyph * 16 + r], at = (top + r) * stride + left;
          for (let b = 0; b < 8; b++) pixels[at + b] = bits & (128 >> b) ? fg : bg;
          pixels[at + 8] = extend && bits & 1 ? fg : bg;
        }
      }
      if (cursorOn) {
        const { x, y } = this.cursor, fg = PALETTE[attrs[y * COLS + x] & 15];
        for (let r = 13; r < 15; r++) pixels.fill(fg, (y * CH + r) * stride + x * CW, (y * CH + r) * stride + x * CW + CW);
      }
      this.native.getContext('2d').putImageData(this.image, 0, 0);
      const mid = this.big.getContext('2d');
      mid.imageSmoothingEnabled = false;
      mid.drawImage(this.native, 0, 0, this.big.width, this.big.height);

      // Laptops stretch text mode across the panel; upright phones get it letterboxed at 4:3.
      const dpr = window.devicePixelRatio || 1, W = this.stage.width, H = this.stage.height;
      const h = W >= H ? H : W * 0.75;
      Object.assign(this.canvas.style, { width: `${W}px`, height: `${h}px`, top: `${(H - h) / 2}px` });
      this.canvas.width = Math.round(W * dpr);
      this.canvas.height = Math.round(h * dpr);
      const out = this.canvas.getContext('2d');
      out.imageSmoothingQuality = 'high';
      out.drawImage(this.big, 0, 0, this.canvas.width, this.canvas.height);
    }
  };
})();
