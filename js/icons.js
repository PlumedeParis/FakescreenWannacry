// Hand-drawn desktop icons (no vendor artwork).
window.Icons = (() => {
  const svg = (body, box = 48) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box} ${box}" width="${box}" height="${box}">${body}</svg>`;
  const page = (inner) => svg(`<path d="M10 3h20l9 9v33H10z" fill="#fff" stroke="#8c98a8"/><path d="M30 3v9h9z" fill="#d5dde8" stroke="#8c98a8"/>${inner}`);
  const lines = '<path d="M15 19h19M15 24h19M15 29h19M15 34h12" stroke="#7d93ad" stroke-width="2"/>';
  const icons = {
    error: svg('<defs><radialGradient id="e" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="#ff8a75"/><stop offset=".5" stop-color="#e2311d"/><stop offset="1" stop-color="#9c1206"/></radialGradient></defs><circle cx="24" cy="24" r="21" fill="url(#e)" stroke="#fff" stroke-width="2"/><path d="M16 16l16 16M32 16L16 32" stroke="#fff" stroke-width="5.5" stroke-linecap="round"/>'),
    warning: svg('<path d="M24 4L46 43H2z" fill="#ffd42a" stroke="#b48a00" stroke-width="2" stroke-linejoin="round"/><path d="M24 17v13" stroke="#1c1c1c" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="37" r="2.8" fill="#1c1c1c"/>'),
    info: svg('<circle cx="24" cy="24" r="21" fill="#1f6fd0" stroke="#fff" stroke-width="2"/><path d="M24 21v14" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="13" r="3" fill="#fff"/>'),
    folder: svg('<path d="M3 10h15l4 5h23v26H3z" fill="#e0a92e"/><path d="M3 18h42v23H3z" fill="#fbd565" stroke="#c8932a"/>'),
    computer: svg('<rect x="6" y="6" width="36" height="26" rx="2" fill="#d9dde3" stroke="#6b7480"/><rect x="10" y="10" width="28" height="18" fill="#2f7fe0"/><path d="M10 22q9-8 28-4v10H10z" fill="#5fb548"/><path d="M19 32h10l3 7H16z" fill="#aeb6c0"/><rect x="11" y="39" width="26" height="4" rx="1" fill="#d9dde3" stroke="#6b7480"/>'),
    bin: svg('<path d="M11 13h26l-4 31H15z" fill="#dfeaf3" fill-opacity=".9" stroke="#6f8ea8"/><ellipse cx="24" cy="13" rx="13" ry="4" fill="#f4f9fc" stroke="#6f8ea8"/><path d="M17 20l2 20M24 20v20M31 20l-2 20" stroke="#9fb8cb"/><path d="M19 27l5-6 5 6M29 33h-10" fill="none" stroke="#3b9a45" stroke-width="2.5"/>'),
    globe: svg('<circle cx="24" cy="24" r="19" fill="#2f86dd" stroke="#1b5599"/><path d="M12 14q8-7 14-4l-3 7-7 3-2 7-7-3q0-6 5-10zM29 20l10-2q4 8 0 15l-8 6-3-8z" fill="#63b84f"/><ellipse cx="24" cy="24" rx="23" ry="8" fill="none" stroke="#f0c23c" stroke-width="2.5" transform="rotate(-25 24 24)"/>'),
    documents: svg('<path d="M3 10h15l4 5h23v26H3z" fill="#e0a92e"/><path d="M12 6h20v24H12z" fill="#fff" stroke="#8c98a8"/><path d="M15 12h14M15 16h14" stroke="#7d93ad" stroke-width="2"/><path d="M3 20h42v21H3z" fill="#fbd565" stroke="#c8932a"/>'),
    text: page(lines),
    blank: page(''),
    handshake: svg('<rect x="4" y="4" width="40" height="40" fill="#8a1212"/><path d="M7 20l9-5 8 3 8-3 9 5v11l-6 2-8 6-3-1-9-7-8-1z" fill="#f3d13b" stroke="#6b4d00"/><path d="M24 18l-6 6 4 2 5-4 8 9M22 33l3 3M18 30l3 3" fill="none" stroke="#6b4d00" stroke-width="1.6"/>'),
    calc: svg('<rect x="8" y="4" width="32" height="40" rx="2" fill="#4b5a6b"/><rect x="12" y="8" width="24" height="8" fill="#cfe8c9"/><path d="M13 22h5M22 22h5M31 22h5M13 30h5M22 30h5M31 30h5M13 38h5M22 38h5M31 38h5" stroke="#fff" stroke-width="5"/>'),
    // Four plain panes: reads as "start button" without copying a logo.
    start: svg('<path d="M4 9l18-3v17H4zM25 5.500l19-3V23H25zM4 26h18v17l-18-3zM25 26h19v20l-19-3z" fill="currentColor"/>'),
    cursor: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 19" width="12" height="19"><path d="M.5.8v15.700l3.600-3.500 2.300 5.300 2.300-1-2.300-5.200h5z" fill="#fff" stroke="#000"/></svg>',
  };
  icons.url = (name) => `data:image/svg+xml,${encodeURIComponent(icons[name].replaceAll('currentColor', '#fff'))}`;
  icons.image = (name) => { const i = new Image(); i.src = icons.url(name); return i; };
  return icons;
})();
