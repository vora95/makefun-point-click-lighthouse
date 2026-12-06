// Boot + game loop Penjaga Mercusuar. Canvas tetap 1280x480; ?shot=<nama> memilih
// state deterministik untuk screenshot, ?seed=<n> memilih seed lukisan.
import { createState } from './state.js';
import { render } from './render.js';
import { bindInput } from './input.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createState();
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  applyShot(state, shot);
  // Bekukan denyut hotspot untuk screenshot: waktu tetap.
  render(ctx, state, 0);
} else {
  bindInput(canvas, state);
  let last = 0;
  function frame(time) {
    if (time - last > 120) {
      render(ctx, state, time);
      last = time;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
// State diekspos untuk play-test otomatis (klik hotspot via konsol).
window.__lighthouse = { state };
