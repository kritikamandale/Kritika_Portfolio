import { COLORS, FRAMES, GRID_COLS, GRID_ROWS } from './pixelPandaSprite';

// Keep the original 16 × 18 panda at the origin. Transparent space around it
// gives the props room to move without changing the panda's size or hit area.
export const PAD = 8;
export const WIDTH = GRID_COLS + PAD * 2;
export const HEIGHT = GRID_ROWS + 14;

const palette = {
  ...COLORS, A: '#f9bd36', Y: '#fff198', R: '#b02618', B: '#795036',
  C: '#fff1cf', S: '#647292', L: '#9fdbff', M: '#50e8ac', H: '#ed476e',
};
const heart = ['.HH.HH.', 'HPHHHHH', 'HHHHHHH', '.HHHHH.', '..HHH..', '...H...'];
const paw = ['.KKK.', 'KPKPK', 'KKKKK', 'KPPPK', '.KKK.'];
const trophy = [
  '..KKKKKKK..', 'KKKAYAAAKKK', 'KAKAYAAAKAK', 'KAKYAYAAKAK',
  '.KKAYAAAKK.', '...KAAAK...', '....KAK....', '...KYYYK...', '..KKKKKKK..',
];
const icons = [
  // Code brackets, JavaScript and Python
  ['.SSSSSS.', 'SSSSSSSS', 'SSLSSLSS', 'SLSSSSLS', 'SSLSSLSS', 'SSSSSSSS', '.SSSSSS.'],
  ['AAAAAAAA','AAAAAAAA','AAKAKKKA','AAKAKAAA','AAKAKKKA','KAKAAAKA','KKKAKKKA','AAAAAAAA'],
  ['..LLLL..', '..LWLL..', 'SSSSLL..', 'SSSLLLAA', 'SSAAAYYA', '..AAYAAA', '..AAWA..', '..AAAA..'],
];

export function drawPanda(ctx, scene, tick, frame, still) {
  ctx.setTransform(1, 0, 0, 1, PAD, HEIGHT - GRID_ROWS);
  ctx.clearRect(-PAD, GRID_ROWS - HEIGHT, WIDTH, HEIGHT);
  const rect = (x, y, w, h, color) => {
    ctx.fillStyle = palette[color];
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const stamp = (x, y, rows) => rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) {
      if (row[i] !== '.') rect(x + i, y + j, 1, 1, row[i]);
    }
  });
  const beat = Math.floor(tick / 3) % 2;
  const lift = Math.round(Math.sin(tick * Math.PI / 8));
  const confetti = () => {
    for (let i = 0; i < 12; i++) {
      const x = (i * 13) % 30 - 7;
      const y = ((tick + i * 7) % 28) - 13;
      if (x < -1 || x > 16 || y < -2) rect(x, y, 1, 2, 'AHML'[i % 4]);
    }
  };

  if (scene === 'sent' && !still) ctx.translate(0, -Math.round(3 * Math.abs(Math.sin(tick * Math.PI / 6))));
  stamp(0, 0, FRAMES[frame]);
  if (frame === 'sleep') return;

  switch (scene) {
    case 'hero':
    case 'footer':
    case 'sent': {
      const wave = Math.floor(tick / 2) % 2;
      rect(15, 9, 3, 4, 'K');
      rect(17, 7, 2, 4, 'K');
      stamp(16 + wave * 2, 4 - wave, paw);
      if (scene !== 'hero') stamp(-7, -4 + lift, heart);
      if (scene === 'sent') confetti();
      break;
    }
    case 'about':
      // Tiny portrait, lanyard and two lines on a little staff badge.
      stamp(3, 10, ['R........R', '.R......R.', '..KKKKKKK.', '..KWCWWWK.', '..KWKWSSK.', '..KWPWLLK.', '..KKKKKKK.']);
      rect(4, 13, 1, 3, 'K');
      rect(11, 13, 1, 3, 'K');
      stamp(1, 4, ['BBBBBB..BBBBBB', 'B....BBBB....B', 'B....B..B....B', '.BBBB....BBBB.']);
      if (tick % 36 < 3) rect(2 + tick, 5, 1, 1, 'L');
      break;
    case 'projects': {
      const age = still ? 30 : tick % 80;
      const h = Math.min(7, 1 + age);
      rect(1, 17 - h, 14, h, 'K');
      if (h > 2) rect(2, 18 - h, 12, h - 2, 'S');
      if (h === 7) {
        rect(3, 12, 3, 1, 'M');
        rect(7, 12, 4, 1, 'W');
        rect(4, 14, 1 + Math.floor(age / 2) % 6, 1, 'Y');
        if (beat) rect(5 + Math.floor(age / 2) % 6, 14, 1, 1, 'W');
      }
      rect(0, 16, 16, 1, 'L');
      rect(0, 17, 16, 1, 'K');
      rect(0, 12 + beat, 2, 2, 'K');
      rect(14, 13 - beat, 2, 2, 'K');
      break;
    }
    case 'experience':
      stamp(6, 11, ['RRRR', '.RR.', '.RR.', 'RRRR', '.RR.']);
      stamp(12, 9 + beat, ['...KKKK...', '...K..K...', 'KKKKKKKKKK', 'KBBBBBBBBK', 'KCCCCCCCCK', 'KBBBYYBBBK', 'KBBBBBBBBK', 'KKKKKKKKKK']);
      rect(13, 10 + beat, 4, 2, 'K');
      break;
    case 'github': {
      const count = still ? 13 : 1 + Math.floor(tick / 2) % 15;
      rect(0, 10, 16, 8, 'K');
      for (let i = 0; i < 15; i++) {
        rect(1 + (i % 5) * 3, 10 + Math.floor(i / 5) * 3, 2, 2, i < count ? 'GMGMDDM'[i % 7] : 'S');
      }
      if (frame !== 'blink') {
        for (const x of [4, 13]) {
          rect(x, 6, 1, 1, 'K');
          rect(x - 1 + Math.round((count - 1) % 5 / 2), 7, 1, 1, 'W');
        }
      }
      break;
    }
    case 'stack':
      icons.forEach((icon, i) => {
        const phase = (tick / 30 + i / 3) % 1;
        // Rise beside the ears, arc overhead, then pass paw to paw.
        const arc = Math.min(1, phase / 0.8);
        const x = phase < 0.8 ? 4 - 12 * Math.cos(Math.PI * arc) : 16 - 120 * (phase - 0.8);
        const y = phase < 0.8 ? 9 - 23 * Math.sin(Math.PI * arc) : 10;
        stamp(x, y, icon);
      });
      rect(-3, 12 + beat, 5, 2, 'K');
      rect(14, 13 - beat, 5, 2, 'K');
      break;
    case 'achievements':
      confetti();
      rect(14, 9, 4, 4, 'K');
      stamp(13, -1 + lift, trophy);
      rect(17, 6 + lift, 3, 5, 'K');
      break;
    case 'certificates':
      stamp(-2, -6, [
        '........KKKK........','.....KKKSSSSKKK.....','..KKKSSSSASSSSSKKK..',
        'KKSSSSSSSAAAAASSSSKK','..KKKSSSSSSSSAAKKK..','....KKKKSSSSKKKKA...',
        '....KSSSKKKKSSSK.A..','....KKKKKKKKKKKK.A..',
      ]);
      rect(17, 0, 1, 4, 'A');
      rect(16 + beat, 3, 2, 3, 'A');
      break;
    case 'contact':
      stamp(2, 10, ['KKKKKKKKKKKK','KBCCCCCCCCBK','KWBCCCCCCBWK','KWWBCHHCBWWK','KWWWHHHHWWWK','KWWCCHHCCWWK','KKKKKKKKKKKK']);
      rect(1, 12, 2, 3, 'K');
      rect(13, 12, 2, 3, 'K');
      if (tick % 32 < 16) stamp(17, 6 - Math.floor(tick % 32 / 2), heart);
      break;
  }
}
