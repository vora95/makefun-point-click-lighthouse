// Semua konstanta tuning Penjaga Mercusuar: ukuran, warna, posisi hotspot,
// dialog, dan kode peti. Satu file, satu job: angka-angka game hidup di sini.
export const VIEW_W = 1280;
export const VIEW_H = 480;
export const TOP_H = 46;
export const SCENE_TOP = 46;
export const SCENE_BOTTOM = 356;
export const DIALOG_TOP = 356;
export const DIALOG_BOTTOM = 418;
export const INV_TOP = 418;
export const SEED = 7;
export const CHEST_CODE = '417';

// Hotspot di koordinat scene (canvas 1280x480).
export const HOTSPOTS = {
  key: { x: 128, y: 92, w: 116, h: 84, label: 'KUNCI KUNINGAN', hint: 'Kunci kuningan di gantungan' },
  radio: { x: 78, y: 196, w: 224, h: 118, label: 'RADIO TUA', hint: 'Radio tua di atas meja' },
  chest: { x: 906, y: 238, w: 252, h: 122, label: 'PETI TERKUNCI', hint: 'Peti kayu ayah, bergembok angka' },
};

// Slot inventory (koordinat canvas penuh).
export const INV_SLOTS = [
  { id: 'key', x: 130, y: 424, w: 150, h: 44, label: 'Kunci Kuningan' },
  { id: 'lantern', x: 292, y: 424, w: 150, h: 44, label: 'Lentera Minyak' },
];

export const DIALOG = {
  intro: 'Malam ini giliranku menjaga mercusuar. Lampunya padam, dan peti ayah terkunci rapat.',
  key: 'Kunci kuningan! Ini pasti membuka peti di sudut ruangan.',
  radio: 'Radio tua berdesis... suara penjaga lama: "Kodenya tertulis di dinding — tapi hanya tampak saat lentera menyala."',
  lantern: 'Lentera menyala! Di dinding tertulis angka: 4 – 1 – 7.',
  chestNoKey: 'Terkunci. Gemboknya butuh kunci kuningan.',
  chestNoCode: 'Gembok angka tiga digit... Kodenya di mana ya? Radio tadi menyebut dinding.',
  chestOpen: 'Klik! Peti terbuka — lentera kuno ayah bersinar hangat. Mercusuar menyala lagi!',
  alreadyKey: 'Kuncinya sudah di sakuku.',
  alreadyRadio: 'Radio itu hanya mendesis. Petunjuknya sudah jelas: nyalakan lentera.',
  alreadyLit: 'Lenteranya sudah menyala terang.',
};

export const TITLE = {
  name: 'PENJAGA MERCUSUAR',
  tag: 'Sebuah petualangan point-and-click',
  goal: 'Tujuan: nyalakan lentera, temukan kodenya, dan buka peti ayah.',
  controls: 'Klik hotspot yang bersinar • Klik lentera di inventory untuk menyalakannya • R = mulai lagi',
};
