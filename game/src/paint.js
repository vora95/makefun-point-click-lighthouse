// Lukisan prosedural scene: dinding, jendela laut + mercusuar, meja, radio,
// gantungan kunci, peti, dan karakter Mira. Tanpa aset eksternal — semua digambar
// dari bentuk Canvas 2D + goresan kuas seeded, jadi hasilnya deterministik.
import { mulberry32, range, pick } from './random.js';
import { SCENE_TOP, SCENE_BOTTOM, HOTSPOTS, CHEST_CODE } from './config.js';

const WALL = ['#7a5a3c', '#8a6a48', '#6b4c32', '#96714f'];
const WOOD = ['#5d4128', '#6e4f30', '#4a3420', '#7d5c39'];

function brushStrokes(ctx, rng, x, y, w, h, colors, n, alpha) {
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = pick(rng, colors);
    ctx.globalAlpha = alpha * (0.4 + rng() * 0.6);
    const bx = x + rng() * w;
    const by = y + rng() * h;
    const bw = 14 + rng() * 46;
    const bh = 4 + rng() * 9;
    ctx.beginPath();
    ctx.ellipse(bx, by, bw, bh, (rng() - 0.5) * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function paintWallAndFloor(ctx, rng) {
  const g = ctx.createLinearGradient(0, SCENE_TOP, 0, SCENE_BOTTOM);
  g.addColorStop(0, '#8a6a48');
  g.addColorStop(0.7, '#6b4c32');
  g.addColorStop(1, '#54391f');
  ctx.fillStyle = g;
  ctx.fillRect(0, SCENE_TOP, 1280, SCENE_BOTTOM - SCENE_TOP);
  brushStrokes(ctx, rng, 0, SCENE_TOP, 1280, 200, WALL, 90, 0.16);
  // Lantai kayu.
  const fg = ctx.createLinearGradient(0, 300, 0, SCENE_BOTTOM);
  fg.addColorStop(0, '#5d4128');
  fg.addColorStop(1, '#3c2a16');
  ctx.fillStyle = fg;
  ctx.fillRect(0, 300, 1280, SCENE_BOTTOM - 300);
  ctx.strokeStyle = 'rgba(20,12,4,0.55)';
  ctx.lineWidth = 2;
  for (let y = 312; y < SCENE_BOTTOM; y += 12) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  for (let x = 40; x < 1280; x += 130) {
    ctx.beginPath();
    ctx.moveTo(x, 300);
    ctx.lineTo(x - 18, SCENE_BOTTOM);
    ctx.stroke();
  }
  brushStrokes(ctx, rng, 0, 300, 1280, 56, WOOD, 50, 0.2);
  // Karpet merah di tengah lantai.
  ctx.fillStyle = '#7e2f28';
  ctx.fillRect(430, 318, 420, 34);
  ctx.strokeStyle = '#c9a24a';
  ctx.lineWidth = 3;
  ctx.strokeRect(436, 321, 408, 28);
  ctx.fillStyle = '#c9a24a';
  ctx.beginPath();
  ctx.ellipse(640, 335, 26, 8, 0, 0, Math.PI * 2);
  ctx.fill();
}

function paintWindow(ctx, rng, lit) {
  const x = 520, y = 62, w = 340, h = 216;
  // Bingkai lengkung.
  ctx.fillStyle = '#3a2415';
  ctx.beginPath();
  ctx.moveTo(x - 10, y + h);
  ctx.lineTo(x - 10, y + 60);
  ctx.quadraticCurveTo(x + w / 2, y - 46, x + w + 10, y + 60);
  ctx.lineTo(x + w + 10, y + h);
  ctx.closePath();
  ctx.fill();
  // Langit senja di dalam jendela.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + 58);
  ctx.quadraticCurveTo(x + w / 2, y - 34, x + w, y + 58);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.clip();
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, '#2c2a55');
  sky.addColorStop(0.55, '#b3543f');
  sky.addColorStop(1, '#e8a34c');
  ctx.fillStyle = sky;
  ctx.fillRect(x, y - 40, w, h + 40);
  // Bintang.
  ctx.fillStyle = '#fff6d8';
  for (let i = 0; i < 26; i++) {
    const sx = x + rng() * w;
    const sy = y + rng() * 70;
    ctx.globalAlpha = 0.35 + rng() * 0.6;
    ctx.fillRect(sx, sy, 2, 2);
  }
  ctx.globalAlpha = 1;
  // Bulan.
  ctx.fillStyle = '#f5e9c8';
  ctx.beginPath();
  ctx.arc(x + 62, y + 34, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d9c69a';
  ctx.beginPath();
  ctx.arc(x + 56, y + 30, 4, 0, Math.PI * 2);
  ctx.arc(x + 68, y + 40, 3, 0, Math.PI * 2);
  ctx.fill();
  // Laut.
  const sea = ctx.createLinearGradient(0, y + 150, 0, y + h);
  sea.addColorStop(0, '#c97e46');
  sea.addColorStop(1, '#274060');
  ctx.fillStyle = sea;
  ctx.fillRect(x, y + 150, w, h - 150);
  ctx.strokeStyle = 'rgba(255,220,160,0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    const wy = y + 158 + i * 8;
    ctx.beginPath();
    for (let px = x; px <= x + w; px += 12) {
      const yy = wy + Math.sin(px * 0.05 + i * 2) * 2.5;
      if (px === x) ctx.moveTo(px, yy);
      else ctx.lineTo(px, yy);
    }
    ctx.stroke();
  }
  // Mercusuar di kejauhan + sorot cahaya.
  const lx = x + w - 78;
  ctx.fillStyle = '#1d1a26';
  ctx.beginPath();
  ctx.moveTo(lx - 16, y + 168);
  ctx.lineTo(lx - 10, y + 84);
  ctx.lineTo(lx + 10, y + 84);
  ctx.lineTo(lx + 16, y + 168);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8e0c8';
  ctx.fillRect(lx - 12, y + 108, 24, 10);
  ctx.fillRect(lx - 11, y + 132, 22, 10);
  ctx.fillStyle = '#1d1a26';
  ctx.fillRect(lx - 13, y + 78, 26, 10);
  const beam = ctx.createLinearGradient(lx, y + 82, lx - 190, y + 40);
  beam.addColorStop(0, lit ? 'rgba(255,240,180,0.95)' : 'rgba(255,240,180,0.55)');
  beam.addColorStop(1, 'rgba(255,240,180,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(lx - 4, y + 78);
  ctx.lineTo(lx - 190, y + 30);
  ctx.lineTo(lx - 190, y + 96);
  ctx.lineTo(lx - 4, y + 90);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fff3c0';
  ctx.beginPath();
  ctx.arc(lx, y + 84, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Palang jendela.
  ctx.strokeStyle = '#3a2415';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y - 30);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + 140);
  ctx.lineTo(x + w, y + 140);
  ctx.stroke();
}

function paintDeskAndRadio(ctx, rng) {
  // Meja kayu kiri.
  ctx.fillStyle = '#4a3420';
  ctx.fillRect(60, 268, 280, 16);
  ctx.fillStyle = '#5d4128';
  ctx.fillRect(66, 252, 268, 18);
  brushStrokes(ctx, rng, 66, 252, 268, 18, WOOD, 14, 0.25);
  ctx.fillStyle = '#3c2a16';
  ctx.fillRect(76, 284, 14, 66);
  ctx.fillRect(310, 284, 14, 66);
  // Radio tua di atas meja.
  const rx = 120, ry = 196;
  ctx.fillStyle = '#2e2118';
  ctx.beginPath();
  ctx.roundRect(rx - 6, ry - 6, 148, 66, 8);
  ctx.fill();
  const rg = ctx.createLinearGradient(rx, ry, rx, ry + 54);
  rg.addColorStop(0, '#8a5a2e');
  rg.addColorStop(1, '#5d3a1c');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.roundRect(rx, ry, 136, 54, 6);
  ctx.fill();
  // Kisi speaker.
  ctx.fillStyle = '#2a1a0e';
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(rx + 12, ry + 10 + i * 8, 44, 4);
  }
  // Layar frekuensi + tombol.
  ctx.fillStyle = '#f5e9c8';
  ctx.fillRect(rx + 66, ry + 8, 58, 16);
  ctx.strokeStyle = '#8a2f28';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(rx + 70, ry + 20);
  ctx.lineTo(rx + 82, ry + 12);
  ctx.lineTo(rx + 96, ry + 18);
  ctx.lineTo(rx + 110, ry + 11);
  ctx.stroke();
  ctx.fillStyle = '#c9a24a';
  ctx.beginPath();
  ctx.arc(rx + 74, ry + 38, 8, 0, Math.PI * 2);
  ctx.arc(rx + 100, ry + 38, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e2118';
  ctx.beginPath();
  ctx.arc(rx + 74, ry + 38, 3, 0, Math.PI * 2);
  ctx.arc(rx + 100, ry + 38, 3, 0, Math.PI * 2);
  ctx.fill();
  // Antena.
  ctx.strokeStyle = '#c9c9c9';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(rx + 120, ry);
  ctx.lineTo(rx + 158, ry - 52);
  ctx.stroke();
  ctx.fillStyle = '#e8e0c8';
  ctx.beginPath();
  ctx.arc(rx + 158, ry - 52, 4, 0, Math.PI * 2);
  ctx.fill();
  // Buku catatan + cangkir di meja.
  ctx.fillStyle = '#d9c9a3';
  ctx.save();
  ctx.translate(262, 240);
  ctx.rotate(-0.08);
  ctx.fillRect(0, 0, 52, 14);
  ctx.restore();
  ctx.fillStyle = '#7e2f28';
  ctx.fillRect(322, 236, 18, 16);
}

function paintKeyHook(ctx, rng, hasKey) {
  // Gantungan + kunci kuningan di dinding kiri atas.
  ctx.fillStyle = '#2a1a0e';
  ctx.beginPath();
  ctx.arc(186, 96, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2a1a0e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(186, 96);
  ctx.lineTo(186, 108);
  ctx.stroke();
  if (!hasKey) return;
  ctx.save();
  ctx.translate(186, 138);
  ctx.rotate(0.12);
  ctx.strokeStyle = '#e8b93c';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, -8, 11, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 3);
  ctx.lineTo(0, 26);
  ctx.moveTo(0, 18);
  ctx.lineTo(9, 18);
  ctx.moveTo(0, 26);
  ctx.lineTo(9, 26);
  ctx.stroke();
  ctx.fillStyle = '#f5d76a';
  ctx.beginPath();
  ctx.arc(-3, -10, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Kilau kunci.
  ctx.fillStyle = 'rgba(255,240,180,0.85)';
  ctx.beginPath();
  ctx.ellipse(178, 126, 3, 7, 0.4, 0, Math.PI * 2);
  ctx.fill();
}

function paintChest(ctx, rng, open) {
  const x = 906, y = 252;
  // Peti kayu kanan bawah.
  ctx.fillStyle = '#3c2a16';
  ctx.fillRect(x, y, 252, 96);
  const cg = ctx.createLinearGradient(x, y, x, y + 96);
  cg.addColorStop(0, '#7d5c39');
  cg.addColorStop(1, '#54391f');
  ctx.fillStyle = cg;
  ctx.fillRect(x + 6, y + 6, 240, 84);
  brushStrokes(ctx, rng, x + 6, y + 6, 240, 84, WOOD, 22, 0.22);
  // Tutup melengkung.
  ctx.fillStyle = '#6e4f30';
  ctx.beginPath();
  ctx.moveTo(x + 6, y + 34);
  ctx.quadraticCurveTo(x + 126, y - 26, x + 246, y + 34);
  ctx.lineTo(x + 246, y + 40);
  ctx.quadraticCurveTo(x + 126, y - 14, x + 6, y + 40);
  ctx.closePath();
  ctx.fill();
  // Pita besi.
  ctx.fillStyle = '#2e2e34';
  ctx.fillRect(x + 40, y - 4, 14, 100);
  ctx.fillRect(x + 198, y - 4, 14, 100);
  ctx.fillRect(x + 6, y + 40, 240, 8);
  if (open) {
    // Tutup terbuka + cahaya emas dari dalam.
    ctx.fillStyle = '#6e4f30';
    ctx.save();
    ctx.translate(x + 126, y + 30);
    ctx.rotate(-0.9);
    ctx.fillRect(-120, -34, 240, 30);
    ctx.restore();
    const glow = ctx.createRadialGradient(x + 126, y + 30, 4, x + 126, y + 30, 90);
    glow.addColorStop(0, 'rgba(255,220,120,0.95)');
    glow.addColorStop(1, 'rgba(255,220,120,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x + 20, y - 60, 212, 110);
    ctx.fillStyle = '#f5d76a';
    ctx.beginPath();
    ctx.arc(x + 126, y + 34, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff3c0';
    ctx.beginPath();
    ctx.arc(x + 126, y + 34, 7, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Gembok angka.
    ctx.fillStyle = '#c9a24a';
    ctx.beginPath();
    ctx.roundRect(x + 106, y + 34, 40, 34, 5);
    ctx.fill();
    ctx.strokeStyle = '#c9a24a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(x + 126, y + 34, 13, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = '#2e2118';
    ctx.beginPath();
    ctx.arc(x + 126, y + 52, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x + 124, y + 52, 4, 8);
  }
}

function paintWallCode(ctx, lit) {
  if (!lit) return;
  // Kode 417 tergores di dinding, hanya tampak saat lentera menyala.
  ctx.save();
  ctx.translate(880, 120);
  ctx.rotate(-0.03);
  ctx.fillStyle = 'rgba(255,240,180,0.95)';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.fillText('4  1  7', 0, 0);
  ctx.font = 'italic 15px Georgia, serif';
  ctx.fillStyle = 'rgba(255,240,180,0.7)';
  ctx.fillText('— kode peti ayah —', 6, 26);
  ctx.restore();
}

function paintMira(ctx, rng) {
  // Mira, penjaga mercusuar: mantel kuning, topi, berdiri di tengah ruangan.
  const x = 430;
  ctx.save();
  // Bayangan.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(x, 348, 52, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  // Sepatu bot.
  ctx.fillStyle = '#2e2118';
  ctx.fillRect(x - 26, 322, 20, 24);
  ctx.fillRect(x + 6, 322, 20, 24);
  // Mantel kuning panjang.
  const coat = ctx.createLinearGradient(x - 34, 190, x + 34, 190);
  coat.addColorStop(0, '#d8a41e');
  coat.addColorStop(0.5, '#f0c040');
  coat.addColorStop(1, '#c9920f');
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(x - 26, 196);
  ctx.quadraticCurveTo(x - 40, 260, x - 34, 326);
  ctx.lineTo(x + 34, 326);
  ctx.quadraticCurveTo(x + 40, 260, x + 26, 196);
  ctx.closePath();
  ctx.fill();
  // Kancing + saku.
  ctx.fillStyle = '#7a5a10';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(x, 214 + i * 26, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  // Lengan.
  ctx.fillStyle = '#d8a41e';
  ctx.beginPath();
  ctx.ellipse(x - 34, 246, 10, 34, 0.25, 0, Math.PI * 2);
  ctx.ellipse(x + 34, 246, 10, 34, -0.25, 0, Math.PI * 2);
  ctx.fill();
  // Tangan.
  ctx.fillStyle = '#e8b88a';
  ctx.beginPath();
  ctx.arc(x - 40, 280, 8, 0, Math.PI * 2);
  ctx.arc(x + 40, 280, 8, 0, Math.PI * 2);
  ctx.fill();
  // Kepala + rambut.
  ctx.fillStyle = '#e8b88a';
  ctx.beginPath();
  ctx.arc(x, 168, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a2c14';
  ctx.beginPath();
  ctx.arc(x, 160, 25, Math.PI * 0.95, Math.PI * 2.05);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x - 22, 176, 7, 16, 0.3, 0, Math.PI * 2);
  ctx.ellipse(x + 22, 176, 7, 16, -0.3, 0, Math.PI * 2);
  ctx.fill();
  // Topi penjaga.
  ctx.fillStyle = '#2e4a6e';
  ctx.beginPath();
  ctx.ellipse(x, 148, 34, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(x - 22, 128, 44, 22);
  ctx.beginPath();
  ctx.ellipse(x, 128, 23, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c9a24a';
  ctx.fillRect(x - 22, 144, 44, 5);
  // Mata + senyum.
  ctx.fillStyle = '#1d1a26';
  ctx.beginPath();
  ctx.arc(x - 9, 168, 2.5, 0, Math.PI * 2);
  ctx.arc(x + 9, 168, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a3a20';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, 176, 7, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.restore();
}

function paintHotspotGlow(ctx, time, state) {
  // Cincin emas berdenyut di tiap hotspot yang masih bisa dipakai.
  const pulse = 0.55 + 0.35 * Math.sin(time / 350);
  ctx.save();
  ctx.globalAlpha = pulse;
  ctx.strokeStyle = '#ffd76a';
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 7]);
  for (const [id, hs] of Object.entries(HOTSPOTS)) {
    if (id === 'key' && state.hasKey) continue;
    if (id === 'chest' && state.chestOpen) continue;
    ctx.beginPath();
    ctx.roundRect(hs.x - 6, hs.y - 6, hs.w + 12, hs.h + 12, 12);
    ctx.stroke();
  }
  ctx.restore();
  ctx.setLineDash([]);
}

export function paintScene(ctx, state, time) {
  const rng = mulberry32(7);
  paintWallAndFloor(ctx, rng);
  paintWindow(ctx, rng, state.lanternLit);
  paintDeskAndRadio(ctx, rng);
  paintKeyHook(ctx, rng, !state.hasKey);
  paintChest(ctx, rng, state.chestOpen);
  paintWallCode(ctx, state.lanternLit);
  paintMira(ctx, rng);
  // Cahaya lentera: ruangan menghangat saat lentera menyala.
  if (state.lanternLit) {
    const warm = ctx.createRadialGradient(640, 220, 40, 640, 220, 620);
    warm.addColorStop(0, 'rgba(255,214,120,0.20)');
    warm.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = warm;
    ctx.fillRect(0, SCENE_TOP, 1280, SCENE_BOTTOM - SCENE_TOP);
  } else {
    const dim = ctx.createLinearGradient(0, SCENE_TOP, 0, SCENE_BOTTOM);
    dim.addColorStop(0, 'rgba(20,16,50,0.16)');
    dim.addColorStop(1, 'rgba(20,16,50,0.30)');
    ctx.fillStyle = dim;
    ctx.fillRect(0, SCENE_TOP, 1280, SCENE_BOTTOM - SCENE_TOP);
  }
  paintHotspotGlow(ctx, time, state);
}
