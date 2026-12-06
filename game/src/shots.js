// State deterministik per ?shot= — dipakai screenshot headless supaya tiap shot
// selalu menampilkan adegan yang sama. Seed tetap, tanpa waktu dinding.
import { DIALOG } from './config.js';

export function applyShot(state, name) {
  state.screen = 'play';
  state.hasKey = false;
  state.lanternLit = false;
  state.codeKnown = false;
  state.chestOpen = false;
  state.steps = 0;
  state.dialogue = DIALOG.intro;
  if (name === 'start') {
    state.screen = 'title';
  } else if (name === 'play') {
    // Adegan awal: dialog intro, lentera di inventory, kunci masih di gantungan.
  } else if (name === 'play2') {
    // Progres puzzle: kunci didapat, lentera menyala, kode terungkap di dinding.
    state.hasKey = true;
    state.lanternLit = true;
    state.codeKnown = true;
    state.steps = 2;
    state.dialogue = DIALOG.lantern;
  } else if (name === 'end') {
    state.hasKey = true;
    state.lanternLit = true;
    state.codeKnown = true;
    state.chestOpen = true;
    state.steps = 4;
    state.screen = 'won';
    state.dialogue = DIALOG.chestOpen;
  }
}
