// Level 4: Petya (2016). Fake CHKDSK, then the flashing skull, then the ransom note.
Prank.add({
  id: 'petya',
  name: 'Petya',
  year: 2016,
  level: 'Severe',
  title: 'CHKDSK',
  summary: 'A fake disk repair runs for 40 seconds, then the red skull flashes until someone presses a key.',
  start(stage) {
    const WHITE_ON_RED = 0x4f, RED_ON_WHITE = 0xf4;
    const SKULL = [
      '             uu$$$$$$$$$$$uu',
      '          uu$$$$$$$$$$$$$$$$$uu',
      '         u$$$$$$$$$$$$$$$$$$$$$u',
      '        u$$$$$$$$$$$$$$$$$$$$$$$u',
      '       u$$$$$$$$$$$$$$$$$$$$$$$$$u',
      '       u$$$$$$$$$$$$$$$$$$$$$$$$$u',
      '       u$$$$$$*   *$$$*   *$$$$$$u',
      '       *$$$$*      u$u       $$$$*',
      '        $$$u       u$u       u$$$',
      '        $$$u      u$$$u      u$$$',
      '         *$$$$uu$$$   $$$uu$$$$*',
      '          *$$$$$$$*   *$$$$$$$*',
      '            u$$$$$$$u$$$$$$$u',
      '             u$*$*$*$*$*$*$u',
      '  uuu        $$u$ $ $ $ $u$$       uuu',
      ' u$$$$        $$$$$u$u$u$$$       u$$$$',
      '  $$$$$uu      *$$$$$$$$$*     uu$$$$$$',
      'u$$$$$$$$$$$uu    *****    uuuu$$$$$$$$$',
      '$$$$***$$$$$$$$$$uuu   uu$$$$$$$$$***$$$*',
      ' ***      **$$$$$$$$$$$uu **$***',
      '          uuuu **$$$$$$$$$$uuu',
      ' u$$$uuu$$$$$$$$$uu **$$$$$$$$$$$uuu$$$',
      ' $$$$$$$$$$****           **$$$$$$$$$$$*',
      '   *$$$$$*                      **$$$$**',
      '     $$$*     PRESS ANY KEY!      $$$$*',
    ];
    const screen = new TextScreen(stage);
    const pick = (n) => Array.from({ length: n }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz123456789'[Math.floor(Math.random() * 57)]).join('');
    let phase = 'chkdsk', key = '';

    const chkdsk = () => {
      screen.clear(0x07);
      ['Repairing file system on C:', '',
        'The type of the file system is NTFS.',
        'One of your disks contains errors and needs to be repaired. This process',
        'may take several hours to complete.It is strongly recommended to let it',
        'complete.', '',
        'WARNING: DO NOT TURN OFF YOUR PC! IF YOU ABORT THIS PROCESS, YOU COULD',
        'DESTROY ALL OF YOUR DATA! PLEASE ENSURE THAT YOUR POWER CABLE IS PLUGGED',
        'IN!'].forEach((text, i) => screen.put(2, i + 1, text));
      const TOTAL = 132096, began = performance.now();
      const stop = stage.every(90, () => {
        const done = Math.min(1, (performance.now() - began) / 40000);
        const sector = Math.floor(done * TOTAL / 2) * 2;
        screen.put(2, 12, `CHKDSK is repairing sector ${sector} of ${TOTAL} (${Math.floor(done * 100)}%)`);
        if (done === 1) {
          stop();
          stage.after(900, () => { screen.clear(0x07); });
          stage.after(3200, skull);
        }
      });
    };

    const skull = () => {
      phase = 'skull';
      let inverted = false;
      const draw = () => {
        screen.clear(inverted ? RED_ON_WHITE : WHITE_ON_RED);
        SKULL.forEach((text, y) => screen.put(19, y, text));
      };
      draw();
      // About one full flash a second: unsettling, but under the photosensitivity limit of three.
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        stopFlash = stage.every(500, () => { inverted = !inverted; draw(); });
      }
    };
    let stopFlash = () => {};

    const note = () => {
      stopFlash();
      phase = 'note';
      screen.clear(WHITE_ON_RED);
      screen.put(0, 1, String.fromCharCode(0xdc).repeat(80));
      const id = pick(6);
      const code = Array.from({ length: 15 }, () => pick(6));
      const lines = {
        0: 'You became victim of the PETYA RANSOMWARE!',
        3: 'The harddisks of your computer have been encrypted with an military grade',
        4: 'encryption algorithm. There is no way to restore your data without a special',
        5: 'key. You can purchase this key on the darknet page shown in step 2.',
        7: 'To purchase your key and restore your data, please follow these three easy',
        8: 'steps:',
        10: '1. Download the Tor Browser at "https://www.torproject.org/". If you need',
        11: '   help, please google for "access onion page".',
        12: '2. Visit one of the following pages with the Tor Browser:',
        // 0, 1, 8 and 9 never occur in onion names, so these addresses cannot exist.
        14: `   http://petya01890189018.onion/${id}`,
        15: `   http://petya98109810981.onion/${id}`,
        17: '3. Enter your personal decryption code there:',
        19: `   ${code.slice(0, 10).join('-')}-`,
        20: `   ${code.slice(10).join('-')}`,
        22: 'If you already purchased your key, please enter it below.',
        24: 'Key: ',
      };
      for (const [y, text] of Object.entries(lines)) screen.put(1, +y, text);
      resetKey();
    };
    const resetKey = () => {
      key = '';
      screen.put(1, 24, 'Key: '.padEnd(79));
      Object.assign(screen.cursor, { x: 6, y: 24, visible: true });
    };

    stage.on(window, 'keydown', (e) => {
      if (['Shift', 'Control', 'Alt', 'Meta', 'Escape'].includes(e.key) || /^F\d+$/.test(e.key) || e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      if (phase === 'skull') note();
      else if (phase === 'note') {
        if (e.key === 'Enter' && key) {
          phase = 'checking';
          screen.cursor.visible = false;
          screen.put(1, 24, 'Incorrect key! Please try again.'.padEnd(78));
          stage.after(1800, () => { phase = 'note'; resetKey(); });
        } else if (e.key === 'Backspace') key = key.slice(0, -1);
        else if (/^[!-~]$/.test(e.key) && key.length < 32) key += e.key;
        else return;
        if (phase === 'note') { screen.put(6, 24, key.padEnd(33)); screen.cursor.x = 6 + key.length; }
      }
    });
    stage.on(stage.root, 'click', () => { if (phase === 'skull') note(); });

    chkdsk();
  },
});
