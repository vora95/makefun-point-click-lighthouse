// Input: klik mouse (dipetakan ke koordinat canvas 1280x480) + keyboard.
// R = mulai lagi, 1/2/3 = pilih hotspot (kunci/radio/peti), L = nyalakan lentera.
import { applyClick, resetState, clickKey, clickRadio, clickChest, clickLantern } from './state.js';

export function bindInput(canvas, state) {
  canvas.addEventListener('pointerdown', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 1280;
    const y = ((event.clientY - rect.top) / rect.height) * 480;
    applyClick(state, x, y);
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'r' || event.key === 'R') {
      resetState(state);
    } else if (state.screen === 'play') {
      if (event.key === '1') clickKey(state);
      else if (event.key === '2') clickRadio(state);
      else if (event.key === '3') clickChest(state);
      else if (event.key === 'l' || event.key === 'L') clickLantern(state);
    } else if (event.key === 'Enter' && state.screen === 'title') {
      state.screen = 'play';
    }
  });
}
