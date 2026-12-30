// Level 1: Cascade / 1701 (1987). Letters come loose from the DOS prompt and pile up at the bottom.
Prank.add({
  id: 'cascade',
  name: 'Cascade',
  year: 1987,
  level: 'Low',
  title: 'MS-DOS Prompt',
  summary: 'Letters come loose and drop to the bottom of a DOS prompt. The prompt still takes typing.',
  start(stage) {
    const FILES = ('COUNTRY.SYS COUNTRY.TXT DEBUG.EXE EDIT.COM EXPAND.EXE FDISK.EXE FORMAT.COM KEYB.COM KEYBOARD.SYS MEM.EXE '
      + 'NETWORKS.TXT NLSFUNC.EXE OS2.TXT QBASIC.EXE README.TXT SCANDISK.EXE SYS.COM XCOPY.EXE CHOICE.COM DEFRAG.EXE '
      + 'DEFRAG.HLP DELOLDOS.EXE DOSHELP.HLP EGA.CPI EGA2.CPI EGA3.CPI EMM386.EXE KEYBRD2.SYS MSCDEX.EXE SCANDISK.INI '
      + 'ANSI.SYS APPEND.EXE CHKSTATE.SYS DBLWIN.HLP DELTREE.EXE DISKCOMP.COM DISKCOPY.COM DISPLAY.SYS DOSKEY.COM DRVSPACE.EXE '
      + 'DRVSPACE.HLP DRVSPACE.INF DRVSPACE.SYS MSD.EXE REPLACE.EXE RESTORE.EXE HELP.HLP DRIVER.SYS EDIT.HLP FASTHELP.EXE '
      + 'FASTOPEN.EXE FC.EXE FIND.EXE GRAPHICS.COM GRAPHICS.PRO HELP.COM HIMEM.SYS INTERLNK.EXE INTERSVR.EXE LOADFIX.COM '
      + 'README.NOW MEMMAKER.EXE MEMMAKER.HLP MEMMAKER.INF MODE.COM MORE.COM MOVE.EXE MOUSE.COM POWER.EXE PRINT.EXE '
      + 'QBASIC.HLP SETVER.EXE SHARE.EXE SIZER.EXE SMARTDRV.EXE SORT.EXE SUBST.EXE TREE.COM UNDELETE.EXE VSAFE.COM').split(' ');
    const COLS = 80, ROWS = 25, SPACE = 32;
    const screen = new TextScreen(stage);
    const prompt = () => screen.print('\nC:\\DOS>');
    let line = '', falling = [], infectedAt = 0;

    const bad = () => screen.print('Bad command or file name\n');
    const dirWide = () => {
      let out = ' Volume in drive C is MS-DOS_6\n Volume Serial Number is 1B2E-1704\n Directory of C:\\DOS\n\n';
      FILES.forEach((f, i) => { out += i % 5 === 4 ? `${f}\n` : f.padEnd(16); });
      screen.print(`${out}${String(FILES.length).padStart(9)} file(s)      5,843,186 bytes\n${' '.repeat(17)}30,842,880 bytes free\n`);
    };
    const run = (command) => {
      const [name] = command.trim().toLowerCase().split(/\s+/);
      if (!name) return;
      if (name === 'cls') { screen.clear(); screen.cursor.y = -1; }
      else if (name === 'dir') dirWide();
      else if (name === 'ver') screen.print('\nMS-DOS Version 6.22\n\n');
      else if (name === 'vsafe' || name === 'scandisk' || name === 'help') screen.print('Not enough memory\n');
      else bad();
    };
    const reset = () => {
      falling = [];
      line = '';
      screen.clear();
      screen.print('C:\\DOS>dir /w\n\n');
      dirWide();
      prompt();
      infectedAt = performance.now() + 3500;
    };

    stage.on(window, 'keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Enter') { falling = []; screen.print('\n'); run(line); line = ''; prompt(); }
      else if (e.key === 'Backspace') { if (line) { line = line.slice(0, -1); screen.print('\b'); } }
      else if (/^[ -~]$/.test(e.key) && line.length < 66) { line += e.key; screen.print(e.key); }
      else return;
      e.preventDefault();
    });

    const loose = () => {
      const found = [];
      for (let c = 0; c < COLS * (ROWS - 1); c++) if (screen.chars[c] !== SPACE && screen.chars[c + COLS] === SPACE) found.push(c);
      return found;
    };

    screen.cursor.visible = true;
    reset();

    // Drop letters, slowly at first and then in a downpour.
    let settledSince = 0;
    stage.every(() => {
      const t = Math.max(0, performance.now() - infectedAt) / 1000;
      return Math.max(28, 1100 * Math.exp(-t / 9));
    }, () => {
      if (performance.now() < infectedAt || falling.length > 9) return;
      const cells = loose();
      if (cells.length) { settledSince = 0; falling.push(cells[Math.floor(Math.random() * cells.length)]); }
      else if (!falling.length) {
        settledSince ||= performance.now();
        if (performance.now() - settledSince > 9000) { settledSince = 0; reset(); }
      }
    });
    stage.every(26, () => {
      if (!falling.length) return;
      const next = [];
      for (const c of falling) {
        const below = c + COLS;
        if (below >= COLS * ROWS || screen.chars[c] === SPACE || screen.chars[below] !== SPACE) continue;
        screen.chars[below] = screen.chars[c];
        screen.chars[c] = SPACE;
        next.push(below);
      }
      falling = next;
      stage.beep(90 + Math.random() * 120, 3, { volume: 0.03 });
      screen.dirty = true;
    });
  },
});
