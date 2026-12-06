// State + logika puzzle Penjaga Mercusuar. Murni fungsi atas state polos —
// tanpa DOM, tanpa waktu dinding — jadi gampang diuji dan deterministik.
import { DIALOG, HOTSPOTS, INV_SLOTS } from './config.js';

export function createState() {
  return {
    screen: 'title', // 'title' | 'play' | 'won'
    hasKey: false,
    lanternLit: false,
    codeKnown: false,
    chestOpen: false,
    steps: 0,
    dialogue: DIALOG.intro,
    speaker: 'Mira',
  };
}

export function resetState(state) {
  const fresh = createState();
  fresh.screen = 'play';
  Object.assign(state, fresh);
}

export function progressCount(state) {
  return (state.hasKey ? 1 : 0) + (state.lanternLit ? 1 : 0) + (state.chestOpen ? 1 : 0);
}

function hit(rect, x, y) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}

export function hotspotAt(x, y) {
  for (const [id, rect] of Object.entries(HOTSPOTS)) {
    if (hit(rect, x, y)) return id;
  }
  return null;
}

export function inventorySlotAt(x, y) {
  for (const slot of INV_SLOTS) {
    if (hit(slot, x, y)) return slot.id;
  }
  return null;
}

export function clickKey(state) {
  if (state.hasKey) {
    state.dialogue = DIALOG.alreadyKey;
    return;
  }
  state.hasKey = true;
  state.steps += 1;
  state.dialogue = DIALOG.key;
}

export function clickRadio(state) {
  state.steps += 1;
  state.dialogue = state.lanternLit ? DIALOG.alreadyRadio : DIALOG.radio;
}

export function clickLantern(state) {
  if (state.lanternLit) {
    state.dialogue = DIALOG.alreadyLit;
    return;
  }
  state.lanternLit = true;
  state.codeKnown = true;
  state.steps += 1;
  state.dialogue = DIALOG.lantern;
}

export function clickChest(state) {
  if (state.chestOpen) return;
  state.steps += 1;
  if (!state.hasKey) {
    state.dialogue = DIALOG.chestNoKey;
    return;
  }
  if (!state.codeKnown) {
    state.dialogue = DIALOG.chestNoCode;
    return;
  }
  state.chestOpen = true;
  state.dialogue = DIALOG.chestOpen;
  state.screen = 'won';
}

// Satu klik di koordinat canvas -> ubah state. Mengembalikan true bila klik
// mengenai sesuatu yang bisa dipakai.
export function applyClick(state, x, y) {
  if (state.screen === 'title') {
    state.screen = 'play';
    return true;
  }
  if (state.screen === 'won') {
    // Klik di mana saja pada layar menang = main lagi.
    if (x >= 520 && x <= 760 && y >= 300 && y <= 348) resetState(state);
    return true;
  }
  const slot = inventorySlotAt(x, y);
  if (slot === 'lantern') {
    clickLantern(state);
    return true;
  }
  const hs = hotspotAt(x, y);
  if (hs === 'key') clickKey(state);
  else if (hs === 'radio') clickRadio(state);
  else if (hs === 'chest') clickChest(state);
  else return false;
  return true;
}
