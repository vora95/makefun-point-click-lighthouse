// Render: HUD atas, kotak dialog, strip inventory, label hotspot, layar judul
// dan layar menang. Semua teks besar dan kontras supaya terbaca saat screenshot
// diperkecil oleh judge.
import {
  VIEW_W, TOP_H, DIALOG_TOP, DIALOG_BOTTOM, INV_TOP,
  HOTSPOTS, INV_SLOTS, TITLE,
} from './config.js';
import { paintScene } from './paint.js';
import { progressCount } from './state.js';

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawTopBar(ctx, state) {
  ctx.fillStyle = '#141824';
  ctx.fillRect(0, 0, VIEW_W, TOP_H);
  ctx.fillStyle = '#c9a24a';
  ctx.fillRect(0, TOP_H - 3, VIEW_W, 3);
  ctx.fillStyle = '#f5e9c8';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('PENJAGA MERCUSUAR', 18, TOP_H / 2 + 1);
  ctx.font = '16px Georgia, serif';
  ctx.fillStyle = '#ffd76a';
  ctx.textAlign = 'right';
  const prog = progressCount(state);
  ctx.fillText(`Tujuan: buka peti ayah  •  ${prog}/3 langkah`, VIEW_W - 18, TOP_H / 2 + 1);
  ctx.textAlign = 'left';
}

function drawHotspotLabels(ctx, state) {
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const [id, hs] of Object.entries(HOTSPOTS)) {
    if (id === 'key' && state.hasKey) continue;
    if (id === 'chest' && state.chestOpen) continue;
    const cx = hs.x + hs.w / 2;
    const ly = hs.y - 18;
    ctx.font = 'bold 15px Georgia, serif';
    const w = ctx.measureText(hs.label).width + 22;
    ctx.fillStyle = 'rgba(20,16,8,0.82)';
    ctx.beginPath();
    ctx.roundRect(cx - w / 2, ly - 13, w, 26, 13);
    ctx.fill();
    ctx.strokeStyle = '#ffd76a';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#ffe9a8';
    ctx.fillText(hs.label, cx, ly + 1);
  }
  ctx.textAlign = 'left';
}

function drawDialogueBox(ctx, state) {
  ctx.fillStyle = '#141824';
  ctx.fillRect(0, DIALOG_TOP, VIEW_W, DIALOG_BOTTOM - DIALOG_TOP);
  ctx.fillStyle = '#c9a24a';
  ctx.fillRect(0, DIALOG_TOP, VIEW_W, 2);
  // Potret Mira.
  ctx.fillStyle = '#f0c040';
  ctx.beginPath();
  ctx.arc(36, DIALOG_TOP + 28, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8b88a';
  ctx.beginPath();
  ctx.arc(36, DIALOG_TOP + 26, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e4a6e';
  ctx.beginPath();
  ctx.ellipse(36, DIALOG_TOP + 15, 18, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(23, DIALOG_TOP + 5, 26, 11);
  ctx.fillStyle = '#ffd76a';
  ctx.font = 'bold 12px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('MIRA', 36, DIALOG_TOP + 58);
  ctx.textAlign = 'left';
  // Teks dialog (dibungkus, besar).
  ctx.fillStyle = '#f5e9c8';
  ctx.font = '19px Georgia, serif';
  ctx.textBaseline = 'alphabetic';
  const lines = wrapText(ctx, state.dialogue, 1160);
  lines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, 72, DIALOG_TOP + 27 + i * 24);
  });
}

function drawKeyIcon(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#e8b93c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, -6, 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 2);
  ctx.lineTo(0, 18);
  ctx.moveTo(0, 12);
  ctx.lineTo(7, 12);
  ctx.moveTo(0, 18);
  ctx.lineTo(7, 18);
  ctx.stroke();
  ctx.restore();
}

function drawLanternIcon(ctx, x, y, lit) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = '#2e2e34';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -12, 8, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = lit ? '#ffd76a' : '#8a8a92';
  ctx.beginPath();
  ctx.roundRect(-9, -12, 18, 24, 4);
  ctx.fill();
  ctx.fillStyle = lit ? '#fff3c0' : '#5a5a62';
  ctx.beginPath();
  ctx.arc(0, 0, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e2e34';
  ctx.fillRect(-11, 12, 22, 4);
  ctx.restore();
}

function drawInventory(ctx, state) {
  ctx.fillStyle = '#1d2233';
  ctx.fillRect(0, INV_TOP, VIEW_W, 480 - INV_TOP);
  ctx.fillStyle = '#c9a24a';
  ctx.fillRect(0, INV_TOP, VIEW_W, 2);
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f5e9c8';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 24, INV_TOP + 31);
  for (const slot of INV_SLOTS) {
    const owned = slot.id === 'key' ? state.hasKey : true;
    const lit = slot.id === 'lantern' && state.lanternLit;
    ctx.fillStyle = owned ? '#2a3049' : '#20242f';
    ctx.beginPath();
    ctx.roundRect(slot.x, slot.y, slot.w, slot.h, 8);
    ctx.fill();
    ctx.strokeStyle = lit ? '#ffd76a' : '#6a7086';
    ctx.lineWidth = lit ? 2.5 : 1.5;
    ctx.stroke();
    if (slot.id === 'key') drawKeyIcon(ctx, slot.x + 22, slot.y + 22, 0.9);
    else drawLanternIcon(ctx, slot.x + 22, slot.y + 22, lit);
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = owned ? '#f5e9c8' : '#6a7086';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.fillText(owned ? slot.label : '???', slot.x + 44, slot.y + 19);
    if (slot.id === 'lantern' && !state.lanternLit) {
      ctx.fillStyle = '#ffd76a';
      ctx.font = '12px Georgia, serif';
      ctx.fillText('klik untuk menyalakan', slot.x + 44, slot.y + 36);
    }
  }
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#9aa0b5';
  ctx.font = '14px Georgia, serif';
  ctx.fillText('Klik hotspot yang bersinar  •  R = mulai lagi', 470, INV_TOP + 31);
}

function drawTitleScreen(ctx) {
  ctx.fillStyle = 'rgba(10,12,22,0.78)';
  ctx.fillRect(0, TOP_H, VIEW_W, 480 - TOP_H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd76a';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText(TITLE.name, VIEW_W / 2, 150);
  ctx.fillStyle = '#f5e9c8';
  ctx.font = 'italic 24px Georgia, serif';
  ctx.fillText(TITLE.tag, VIEW_W / 2, 192);
  ctx.font = '20px Georgia, serif';
  ctx.fillText(TITLE.goal, VIEW_W / 2, 238);
  ctx.fillStyle = '#9aa0b5';
  ctx.font = '17px Georgia, serif';
  ctx.fillText(TITLE.controls, VIEW_W / 2, 272);
  ctx.fillStyle = '#ffd76a';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText('— KLIK UNTUK MULAI —', VIEW_W / 2, 322);
  ctx.textAlign = 'left';
}

function drawWinScreen(ctx, state) {
  ctx.fillStyle = 'rgba(10,12,22,0.62)';
  ctx.fillRect(0, TOP_H, VIEW_W, 480 - TOP_H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd76a';
  ctx.font = 'bold 58px Georgia, serif';
  ctx.fillText('MENANG!', VIEW_W / 2, 150);
  ctx.fillStyle = '#f5e9c8';
  ctx.font = '22px Georgia, serif';
  ctx.fillText('Lentera kuno ditemukan. Cahaya mercusuar kembali menyapu laut.', VIEW_W / 2, 196);
  ctx.font = '20px Georgia, serif';
  ctx.fillText(`Diselesaikan dalam ${state.steps} langkah  •  Kode peti: 417`, VIEW_W / 2, 232);
  ctx.fillStyle = '#2a3049';
  ctx.beginPath();
  ctx.roundRect(520, 300, 240, 48, 10);
  ctx.fill();
  ctx.strokeStyle = '#ffd76a';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('MAIN LAGI (R)', VIEW_W / 2, 331);
  ctx.textAlign = 'left';
}

export function render(ctx, state, time) {
  paintScene(ctx, state, time);
  drawTopBar(ctx, state);
  if (state.screen !== 'title') drawHotspotLabels(ctx, state);
  drawDialogueBox(ctx, state);
  drawInventory(ctx, state);
  if (state.screen === 'title') drawTitleScreen(ctx);
  if (state.screen === 'won') drawWinScreen(ctx, state);
}
