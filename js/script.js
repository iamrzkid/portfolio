/* ══════════════════════════
   BIO PROFIL — script.js
══════════════════════════ */

document.getElementById('year').textContent = new Date().getFullYear();

/* Aktifkan animasi setelah halaman siap */
window.addEventListener('load', () => {
  document.body.classList.remove('loading');
  document.body.classList.add('loaded');
});

/* ── Canvas background ── */
const canvas = document.getElementById('bg-canvas');
const ctx    = canvas.getContext('2d');

function resize() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

/* Dot grid config */
const DOT_SPACING = 36;
const DOT_RADIUS  = 1.1;
const DOT_COLOR   = 'rgba(79, 142, 247, 0.18)';

/* Aurora orbs — posisi & ukuran acak tapi konsisten */
const orbs = [
  { cx: 0.18, cy: 0.12, r: 0.42, a: 0.13, color: [37, 99, 235] },
  { cx: 0.80, cy: 0.08, r: 0.38, a: 0.10, color: [99, 102, 241] },
  { cx: 0.50, cy: 0.55, r: 0.55, a: 0.08, color: [29, 78, 216] },
  { cx: 0.10, cy: 0.80, r: 0.32, a: 0.07, color: [79, 142, 247] },
  { cx: 0.88, cy: 0.72, r: 0.36, a: 0.09, color: [67, 56, 202] },
];

/* Scanline opacity — subtle */
const SCAN_ALPHA = 0.025;

function render() {
  const W = canvas.width;
  const H = canvas.height;

  /* 1. Base: very dark navy-black */
  const base = ctx.createLinearGradient(0, 0, 0, H);
  base.addColorStop(0,    '#020510');
  base.addColorStop(0.4,  '#03071a');
  base.addColorStop(0.75, '#020c1b');
  base.addColorStop(1,    '#010308');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);

  /* 2. Aurora glow orbs */
  for (const o of orbs) {
    const x = o.cx * W;
    const y = o.cy * H;
    const r = o.r  * Math.max(W, H);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const [R, G, B] = o.color;
    g.addColorStop(0,   `rgba(${R},${G},${B},${o.a})`);
    g.addColorStop(0.5, `rgba(${R},${G},${B},${o.a * 0.4})`);
    g.addColorStop(1,   `rgba(${R},${G},${B},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  /* 3. Dot grid */
  ctx.fillStyle = DOT_COLOR;
  const cols = Math.ceil(W / DOT_SPACING) + 1;
  const rows = Math.ceil(H / DOT_SPACING) + 1;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * DOT_SPACING;
      const y = r * DOT_SPACING;
      ctx.beginPath();
      ctx.arc(x, y, DOT_RADIUS, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /* 4. Vignette — darken edges */
  const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,8,0.72)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  /* 5. Subtle horizontal scanlines */
  for (let y = 0; y < H; y += 4) {
    ctx.fillStyle = `rgba(0,0,0,${SCAN_ALPHA})`;
    ctx.fillRect(0, y, W, 1);
  }
}

render();
window.addEventListener('resize', render);

/* ══════════════════════════
   BUTTON ANIMATIONS
══════════════════════════ */

/* — Ripple: buat elemen lingkaran dari titik sentuh/klik — */
function createRipple(clientX, clientY, btn) {
  /* Hapus ripple lama */
  btn.querySelectorAll('.ripple-effect').forEach(r => r.remove());

  const rect   = btn.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.className = 'ripple-effect';

  Object.assign(ripple.style, {
    position     : 'absolute',
    left         : (clientX - rect.left) + 'px',
    top          : (clientY - rect.top)  + 'px',
    width        : '0',
    height       : '0',
    borderRadius : '50%',
    background   : 'rgba(79,142,247,0.32)',
    transform    : 'translate(-50%,-50%)',
    pointerEvents: 'none',
    zIndex       : '0',
  });

  btn.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
}

/* — Magnetic hover — desktop saja — */
function addMagnetic(btn) {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const dx   = (e.clientX - rect.left - rect.width  / 2) * 0.12;
    const dy   = (e.clientY - rect.top  - rect.height / 2) * 0.12;
    btn.style.transform = `translate(${dx}px, ${dy - 3}px) scale(1.012)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
}

/* — Pasang semua event ke tiap tombol — */
document.querySelectorAll('.main-links a, .contact-button').forEach(btn => {

  /* MOUSE — desktop */
  btn.addEventListener('mousedown', (e) => {
    createRipple(e.clientX, e.clientY, btn);
  });
  addMagnetic(btn);

  /* TOUCH — mobile & tablet
     Tidak pakai isTouchDevice() — langsung pasang di semua device.
     Di desktop touchstart tidak terpanggil kalau pakai mouse biasa. */
  btn.addEventListener('touchstart', (e) => {
    e.stopPropagation();
    const t = e.touches[0];
    createRipple(t.clientX, t.clientY, btn);

    /* Tambah class tapped — efek visual segera muncul */
    btn.classList.add('btn-tapped');

    /* Bersihkan setelah animasi selesai */
    const cleanup = () => {
      setTimeout(() => btn.classList.remove('btn-tapped'), 350);
      btn.removeEventListener('touchend',    cleanup);
      btn.removeEventListener('touchcancel', cleanup);
    };
    btn.addEventListener('touchend',    cleanup, { once: true });
    btn.addEventListener('touchcancel', cleanup, { once: true });

  }, { passive: true });

});

/* ── PWA ── */
let deferredInstallPrompt;
const installButton = document.getElementById('installButton');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  installButton.hidden = false;
});
installButton.addEventListener('click', async (e) => {
  createRipple(e.clientX, e.clientY, installButton);
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installButton.hidden = true;
});
window.addEventListener('appinstalled', () => { installButton.hidden = true; });

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(console.error);
  });
}
