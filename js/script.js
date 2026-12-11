/* ══════════════════════════
   BIO PROFIL — script.js
══════════════════════════ */

document.getElementById('year').textContent = new Date().getFullYear();

/* ── Canvas background ── */
const canvas = document.getElementById('bg-canvas');
const ctx    = canvas.getContext('2d');

function resize() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

function render() {
  const W = canvas.width, H = canvas.height;

  /* Gradasi atas-bawah: hitam → abu-abu */
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0,   '#000000');
  grad.addColorStop(0.5, '#1a1a1a');
  grad.addColorStop(1,   '#2e2e2e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  requestAnimationFrame(render);
}
render();

/* ── PWA ── */
let deferredInstallPrompt;
const installButton = document.getElementById('installButton');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  installButton.hidden = false;
});
installButton.addEventListener('click', async () => {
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
