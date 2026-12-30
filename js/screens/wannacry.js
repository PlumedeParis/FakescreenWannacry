// Level 5: WannaCry (2017). The Wana Decrypt0r 2.0 window. Nothing here pays, sends or decrypts anything.
Prank.add({
  id: 'wannacry',
  name: 'WannaCry',
  year: 2017,
  level: 'Critical',
  title: 'Wana Decrypt0r 2.0',
  summary: 'The red ransom window with both countdowns running. Every button answers, and closing it brings it back.',
  start(stage) {
    // Not a wallet: 0, O, I and l are never used in Bitcoin addresses, so every wallet app rejects it.
    const ADDRESS = '1Fak3O0lIDoNotPay0xPr4nkW4lletIO0l';
    const TEXT = {
      English: {
        head: 'Ooops, your files have been encrypted!', raised: 'Payment will be raised on', lost: 'Your files will be lost on', left: 'Time Left',
        about: 'About bitcoin', buy: 'How to buy bitcoins?', contact: 'Contact Us', send: 'Send $300 worth of bitcoin to this address:',
        copy: 'Copy', check: 'Check <u>P</u>ayment', decrypt: '<u>D</u>ecrypt',
        body: [['What Happened to My Computer?', 'Your important files are encrypted.',
          'Many of your documents, photos, videos, databases and other files are no longer accessible because they have been encrypted. Maybe you are busy looking for a way to recover your files, but do not waste your time. Nobody can recover your files without our decryption service.'],
        ['Can I Recover My Files?', 'Sure. We guarantee that you can recover all your files safely and easily. But you have not so enough time.',
          'You can decrypt some of your files for free. Try now by clicking <Decrypt>.', 'But if you want to decrypt all your files, you need to pay.',
          'You only have 3 days to submit the payment. After that the price will be doubled.', 'Also, if you don\'t pay in 7 days, you won\'t be able to recover your files forever.',
          'We will have free events for users who are so poor that they couldn\'t pay in 6 months.'],
        ['How Do I Pay?', 'Payment is accepted in Bitcoin only. For more information, click <About bitcoin>.',
          'Please check the current price of Bitcoin and buy some bitcoins. For more information, click <How to buy bitcoins>.', 'And send the correct amount to the address specified in this window.',
          'After your payment, click <Check Payment>. Best time to check: 9:00am - 11:00am GMT from Monday to Friday.', 'Once the payment is checked, you can start decrypting your files immediately.'],
        ['Contact', 'If you need our assistance, send a message by clicking <Contact Us>.'],
        ['', 'We strongly recommend you to not remove this software until you pay and the payment gets processed.']],
      },
      French: {
        head: 'Oups, vos fichiers ont \u00e9t\u00e9 crypt\u00e9s !', raised: 'Le paiement augmentera le', lost: 'Vos fichiers seront perdus le', left: 'Temps restant',
        about: '\u00c0 propos de bitcoin', buy: 'Comment acheter des bitcoins ?', contact: 'Contactez-nous', send: 'Envoyez 300 $ de bitcoin \u00e0 cette adresse :',
        copy: 'Copier', check: 'V\u00e9rifier le <u>p</u>aiement', decrypt: '<u>D</u>\u00e9crypter',
        body: [['Qu\'est-il arriv\u00e9 \u00e0 mon ordinateur ?', 'Vos fichiers importants sont crypt\u00e9s.',
          'Beaucoup de vos documents, photos, vid\u00e9os, bases de donn\u00e9es et autres fichiers ne sont plus accessibles car ils ont \u00e9t\u00e9 crypt\u00e9s. Peut-\u00eatre \u00eates-vous occup\u00e9 \u00e0 chercher un moyen de r\u00e9cup\u00e9rer vos fichiers, mais ne perdez pas votre temps. Personne ne peut r\u00e9cup\u00e9rer vos fichiers sans notre service de d\u00e9cryptage.'],
        ['Puis-je r\u00e9cup\u00e9rer mes fichiers ?', 'Bien s\u00fbr. Nous garantissons que vous pouvez r\u00e9cup\u00e9rer tous vos fichiers facilement et en toute s\u00e9curit\u00e9. Mais vous n\'avez pas beaucoup de temps.',
          'Vous pouvez d\u00e9crypter certains de vos fichiers gratuitement. Essayez maintenant en cliquant sur <D\u00e9crypter>.', 'Mais si vous voulez d\u00e9crypter tous vos fichiers, vous devez payer.',
          'Vous n\'avez que 3 jours pour effectuer le paiement. Apr\u00e8s cela, le prix sera doubl\u00e9.', 'De plus, si vous ne payez pas dans les 7 jours, vous ne pourrez plus jamais r\u00e9cup\u00e9rer vos fichiers.'],
        ['Comment payer ?', 'Le paiement est accept\u00e9 en Bitcoin uniquement. Pour plus d\'informations, cliquez sur <\u00c0 propos de bitcoin>.',
          'Envoyez le montant exact \u00e0 l\'adresse indiqu\u00e9e dans cette fen\u00eatre.', 'Apr\u00e8s votre paiement, cliquez sur <V\u00e9rifier le paiement>.'],
        ['Contact', 'Si vous avez besoin d\'aide, envoyez un message en cliquant sur <Contactez-nous>.']],
      },
      Spanish: {
        head: '\u00a1Ups, sus archivos han sido cifrados!', raised: 'El pago aumentar\u00e1 el', lost: 'Sus archivos se perder\u00e1n el', left: 'Tiempo restante',
        about: 'Acerca de bitcoin', buy: '\u00bfC\u00f3mo comprar bitcoins?', contact: 'Cont\u00e1ctenos', send: 'Env\u00ede $300 en bitcoin a esta direcci\u00f3n:',
        copy: 'Copiar', check: 'Comprobar <u>p</u>ago', decrypt: '<u>D</u>escifrar',
        body: [['\u00bfQu\u00e9 le pas\u00f3 a mi ordenador?', 'Sus archivos importantes est\u00e1n cifrados.',
          'Muchos de sus documentos, fotos, v\u00eddeos, bases de datos y otros archivos ya no son accesibles porque han sido cifrados. Quiz\u00e1 est\u00e9 buscando una forma de recuperarlos, pero no pierda el tiempo. Nadie puede recuperar sus archivos sin nuestro servicio de descifrado.'],
        ['\u00bfPuedo recuperar mis archivos?', 'Claro. Garantizamos que puede recuperar todos sus archivos de forma segura y f\u00e1cil. Pero no tiene mucho tiempo.',
          'Puede descifrar algunos archivos gratis. Pru\u00e9belo ahora haciendo clic en <Descifrar>.', 'Pero si quiere descifrar todos sus archivos, tiene que pagar.',
          'Solo tiene 3 d\u00edas para enviar el pago. Despu\u00e9s el precio se duplicar\u00e1.', 'Adem\u00e1s, si no paga en 7 d\u00edas, no podr\u00e1 recuperar sus archivos nunca m\u00e1s.'],
        ['\u00bfC\u00f3mo pago?', 'Solo se aceptan pagos en Bitcoin. Para m\u00e1s informaci\u00f3n, haga clic en <Acerca de bitcoin>.',
          'Env\u00ede la cantidad correcta a la direcci\u00f3n indicada en esta ventana.', 'Despu\u00e9s de pagar, haga clic en <Comprobar pago>.'],
        ['Contacto', 'Si necesita ayuda, env\u00ede un mensaje haciendo clic en <Cont\u00e1ctenos>.']],
      },
    };
    const esc = (s) => s.replaceAll('<', '&lt;');
    const icon = (name, label) => `<div class="w-icon">${Icons[name]}<span>${label}</span></div>`;

    // The real one swaps the wallpaper for this text; a custom background takes its place.
    const RANSOM = `<div class="wana-wallpaper"><p>Ooops, your important files are encrypted.</p>
        <p>If you see this text, but don't see the "Wana Decrypt0r" window,<br>then your antivirus removed the decrypt software or you deleted<br>it from your computer.</p>
        <p>If you need your files you have to run the decrypt software.</p>
        <p>Please find an application file named "@WanaDecryptor@.exe" in<br>any folder or restore from the antivirus quarantine.</p>
        <p>Run and follow the instructions!</p></div>`;
    const desk = stage.add(`<div class="wana-desktop">${stage.wallpaper(RANSOM)}
      <div class="w-icons">${icon('bin', 'Recycle Bin')}${icon('handshake', '@WanaDecryptor@.exe')}${icon('text', '@Please_Read_Me@.txt')}${icon('blank', 'Holiday photos.zip.WNCRY')}${icon('blank', 'Budget.xlsx.WNCRY')}${icon('blank', 'CV_final.docx.WNCRY')}</div>
      <div class="w-taskbar"><span>${Icons.start}</span><i>${Icons.handshake}</i><time></time></div>
    </div>`);

    const LOCK = `<svg viewBox="0 0 128 128" aria-hidden="true"><defs><linearGradient id="wl" x2="0" y2="1"><stop stop-color="#a5121a"/><stop offset="1" stop-color="#c91d25"/></linearGradient></defs>
      <rect width="128" height="128" fill="url(#wl)"/><path d="M0 0h128v53Q70 66 0 65z" fill="#fff" fill-opacity=".52"/>
      <path d="M41 72V38a23 25 0 0146 0v34" fill="none" stroke="#fff" stroke-width="13"/><rect x="24" y="64" width="81" height="58" rx="5" fill="#fff"/>
      <circle cx="64.500" cy="85" r="8" fill="#a5121a"/><path d="M61 88h7l4 20H57z" fill="#a5121a"/></svg>`;
    const COIN = `<svg viewBox="0 0 136 54" aria-hidden="true"><defs><linearGradient id="wb" x2="0" y2="1"><stop stop-color="#d9d9d9"/><stop offset="1" stop-color="#a9a9a9"/></linearGradient></defs>
      <rect width="136" height="54" fill="url(#wb)"/><circle cx="22" cy="27" r="16" fill="#f7931a"/><text x="22" y="35" text-anchor="middle" font-family="Arial,Liberation Sans,sans-serif" font-weight="700" font-size="23" fill="#fff" transform="rotate(13 22 27)">\u20bf</text>
      <text x="42" y="29" font-family="Ubuntu,Trebuchet MS,Arial,Liberation Sans,sans-serif" font-style="italic" font-weight="700" font-size="25" fill="#4d4d4d" textLength="86">bitcoin</text>
      <text x="43" y="44" font-family="Arial,Liberation Sans,sans-serif" font-weight="700" font-size="10.500" fill="#4d4d4d" textLength="85">ACCEPTED HERE</text></svg>`;
    const panel = (key) => `<section class="wana-panel ${key}"><h3 data-t="${key}"></h3><time></time><b data-t="left"></b><canvas width="350" height="42"></canvas><div class="wana-bar"><i></i></div></section>`;

    const win = stage.add(`<div class="wana" role="dialog" aria-label="Wana Decrypt0r 2.0">
      <div class="wana-title">${Icons.handshake}<span>Wana Decrypt0r 2.0</span><button aria-label="Close">\u2715</button></div>
      <div class="wana-lock">${LOCK}</div>
      <h2 data-t="head"></h2>
      <select aria-label="Language">${Object.keys(TEXT).map((l) => `<option>${l}</option>`).join('')}</select>
      <div class="wana-text" tabindex="0"></div>
      ${panel('raised')}${panel('lost')}
      <nav><a data-t="about"></a><a data-t="buy"></a><a data-t="contact" class="big"></a></nav>
      <div class="wana-pay">${COIN}<b data-t="send"></b><input readonly value="${ADDRESS}" aria-label="Address"><button data-t="copy"></button></div>
      <button class="wana-btn check" data-t="check"></button><button class="wana-btn decrypt" data-t="decrypt"></button>
    </div>`, desk);
    const $ = (s) => win.querySelector(s);

    const setLanguage = (name) => {
      const t = TEXT[name];
      win.querySelectorAll('[data-t]').forEach((el) => { el.innerHTML = t[el.dataset.t]; });
      $('.wana-text').innerHTML = t.body.map(([h, ...ps]) => `${h ? `<h4>${h}</h4>` : ''}${ps.map((p, i) => `<p>${i ? esc(p) : `<b>${p[0]}</b>${esc(p.slice(1))}`}</p>`).join('')}`).join('');
      $('.wana-text').scrollTop = 0;
    };
    setLanguage('English');
    stage.on($('select'), 'change', (e) => setLanguage(e.target.value));

    // Countdown digits on a 5x7 dot matrix.
    const GLYPH = {
      0: ['11111', '10001', '10011', '10101', '11001', '10001', '11111'], 1: ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
      2: ['11111', '00001', '00001', '11111', '10000', '10000', '11111'], 3: ['11111', '00001', '00001', '01111', '00001', '00001', '11111'],
      4: ['10001', '10001', '10001', '11111', '00001', '00001', '00001'], 5: ['11111', '10000', '10000', '11111', '00001', '00001', '11111'],
      6: ['11111', '10000', '10000', '11111', '10001', '10001', '11111'], 7: ['11111', '00001', '00001', '00010', '00100', '00100', '00100'],
      8: ['11111', '10001', '10001', '11111', '10001', '10001', '11111'], 9: ['11111', '10001', '10001', '11111', '00001', '00001', '11111'],
      ':': ['00000', '01100', '01100', '00000', '01100', '01100', '00000'],
    };
    const DAY = 86400000, opened = Date.now() - 143000;
    const clocks = [['.raised', 3], ['.lost', 7]].map(([sel, days]) => {
      const el = $(sel), until = new Date(opened + days * DAY), p = (n) => String(n).padStart(2, '0');
      el.querySelector('time').textContent = `${until.getMonth() + 1}/${until.getDate()}/${until.getFullYear()} ${p(until.getHours())}:${p(until.getMinutes())}:${p(until.getSeconds())}`;
      return { until, total: days * DAY, g: el.querySelector('canvas').getContext('2d'), bar: el.querySelector('i') };
    });
    const tick = () => {
      for (const { until, total, g, bar } of clocks) {
        const ms = Math.max(0, until - Date.now()), s = Math.floor(ms / 1000);
        const digits = [s / 86400, s / 3600 % 24, s / 60 % 60, s % 60].map((n) => String(Math.floor(n)).padStart(2, '0')).join(':');
        g.clearRect(0, 0, 350, 42); g.fillStyle = '#fff';
        [...digits].forEach((c, i) => GLYPH[c].forEach((row, y) => [...row].forEach((on, x) => {
          if (on === '1') g.fillRect(i * 32 + x * 5.4, 2 + y * 5.6, 3.9, 3.9);
        })));
        bar.style.height = `${100 - ms / total * 100}%`;
      }
      desk.querySelector('.w-taskbar time').textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };
    tick();
    stage.every(250, tick);

    const fit = () => {
      const scale = Math.min(1, (stage.width - 12) / 812, (stage.height - 52) / 613);
      win.style.transform = `scale(${scale})`;
      win.style.left = `${(stage.width - 812 * scale) / 2}px`;
      win.style.top = `${Math.max(4, (stage.height - 40 - 613 * scale) / 2)}px`;
    };
    fit();
    stage.on(window, 'resize', fit);
    stage.draggable(win, $('.wana-title'));

    // Dialogs
    const dialog = (title, body, width = 420) => {
      const shade = stage.add(`<div class="w-shade"><div class="w-dialog" role="dialog" aria-label="${title}" style="width:${width}px"><div class="w-dtitle">${title}<button data-close aria-label="Close">\u2715</button></div>${body}</div></div>`, desk);
      const close = () => shade.remove();
      shade.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', close));
      stage.draggable(shade.firstElementChild, shade.querySelector('.w-dtitle'));
      return { shade, close };
    };
    const alertBox = (name, message) => {
      stage.chime();
      dialog('Wana Decrypt0r 2.0', `<div class="w-msg">${Icons[name]}<p>${message}</p></div><div class="w-foot"><button data-close>OK</button></div>`).shade.querySelector('.w-foot button').focus();
    };
    const OFFLINE = 'Failed to send your message!<br>Please make sure that your computer is connected to the Internet and your Internet Service Provider (ISP) does not block connections to the TOR Network!';

    stage.on($('.check'), 'click', () => {
      const wait = dialog('Checking...', '<div class="w-wait"><p>Connecting to server...</p><div><i></i></div></div>', 340);
      stage.after(3200, () => {
        wait.close();
        alertBox('error', 'You did not pay or we did not confirmed your payment!<br>Pay now if you didn\'t and check again after 2 hours.<br><br>Best time to check: 9:00am - 11:00am GMT from Monday to Friday.');
      });
    });
    stage.on($('.decrypt'), 'click', () => {
      const { shade } = dialog('Decrypt', `<div class="w-decrypt"><p>Select a host to decrypt and click "Start".</p><div><select aria-label="Host"><option>My Computer</option></select><button data-start>Start</button></div><pre></pre><div class="w-foot"><button data-close>Close</button></div></div>`, 520);
      const log = shade.querySelector('pre'), start = shade.querySelector('[data-start]');
      start.addEventListener('click', () => {
        start.disabled = true;
        log.textContent = '';
        const files = ['Desktop\\Budget.xlsx', 'Desktop\\CV_final.docx', 'Desktop\\Holiday photos.zip', 'Documents\\passwords.txt', 'Documents\\Taxes 2016.pdf',
          'Pictures\\IMG_0231.jpg', 'Pictures\\IMG_0232.jpg', 'Pictures\\IMG_0233.jpg', 'Videos\\birthday.mp4', 'Music\\mixtape.mp3'];
        files.forEach((f, i) => stage.after(260 * (i + 1), () => { log.textContent += `C:\\Users\\User\\${f}.WNCRY\n`; log.scrollTop = 1e6; }));
        stage.after(260 * 12, () => { start.disabled = false; alertBox('warning', 'Pay now, if you want to decrypt ALL your files!'); });
      });
    });
    // The message box is theatre: its contents are never read, stored or sent.
    stage.on($('nav .big'), 'click', () => {
      const { shade, close } = dialog('Message', '<div class="w-contact"><textarea aria-label="Message" autocomplete="off"></textarea><div class="w-foot"><button data-send>Send</button><button data-close>Cancel</button></div></div>', 440);
      shade.querySelector('textarea').focus();
      shade.querySelector('[data-send]').addEventListener('click', () => { close(); alertBox('error', OFFLINE); });
    });
    stage.on($('.wana-pay button'), 'click', () => $('.wana-pay input').select());

    // Closing it only hides it for a moment.
    const reopen = () => { win.hidden = false; stage.chime(); };
    stage.on($('.wana-title button'), 'click', () => { win.hidden = true; stage.after(2500, reopen); });
  },
});
