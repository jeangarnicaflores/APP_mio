// Genera los sonidos del juego: node scripts/generate-sounds.js
// SPIN_SECONDS, TURNS e ITEMS deben coincidir con components/Wheel.tsx.
const fs = require('fs');
const path = require('path');

const RATE = 22050;
const SPIN_SECONDS = 5;
const TURNS = 6;
const ITEMS = 25;

function save(name, samples) {
  const peak = samples.reduce((max, s) => Math.max(max, Math.abs(s)), 0);
  const data = Buffer.alloc(samples.length * 2);
  samples.forEach((s, i) => data.writeInt16LE(Math.round((s / peak) * 0.8 * 32767), i * 2));
  const head = Buffer.alloc(44);
  head.write('RIFF', 0);
  head.writeUInt32LE(36 + data.length, 4);
  head.write('WAVEfmt ', 8);
  head.writeUInt32LE(16, 16);
  head.writeUInt16LE(1, 20);
  head.writeUInt16LE(1, 22);
  head.writeUInt32LE(RATE, 24);
  head.writeUInt32LE(RATE * 2, 28);
  head.writeUInt16LE(2, 32);
  head.writeUInt16LE(16, 34);
  head.write('data', 36);
  head.writeUInt32LE(data.length, 40);
  fs.writeFileSync(path.join(__dirname, '../assets/sounds', name), Buffer.concat([head, data]));
}

function addTone(out, at, seconds, volume, wave) {
  const start = Math.round(at * RATE);
  for (let i = 0; i < seconds * RATE && start + i < out.length; i++) {
    out[start + i] += volume * wave(i / RATE);
  }
}

// Giro: un clic por casilla, con el mismo frenado (ease-out cúbico) que la ruleta.
const spin = new Array(Math.round(RATE * (SPIN_SECONDS + 0.1))).fill(0);
const total = (TURNS + 0.5) * ITEMS;
let last = -1;
for (let left = Math.floor(total) - 0.5; left > 0; left--) {
  const at = SPIN_SECONDS * (1 - Math.cbrt(left / total));
  if (at - last < 0.035) continue;
  last = at;
  addTone(spin, at, 0.03, 0.6 + 0.4 * (at / SPIN_SECONDS), (t) =>
    Math.exp(-t * 180) * (Math.sin(2 * Math.PI * 1900 * t) + 0.6 * Math.sin(2 * Math.PI * 950 * t))
  );
}
save('spin.wav', spin);

// Resultado: arpegio ascendente y acorde final.
const win = new Array(Math.round(RATE * 1.3)).fill(0);
const bell = (freq, decay) => (t) =>
  Math.min(1, t * 200) *
  Math.exp(-t * decay) *
  (Math.sin(2 * Math.PI * freq * t) + 0.35 * Math.sin(4 * Math.PI * freq * t));
[523.25, 659.25, 783.99].forEach((freq, i) => addTone(win, i * 0.09, 0.4, 0.6, bell(freq, 9)));
[523.25, 783.99, 1046.5, 1318.5].forEach((freq) => addTone(win, 0.27, 1, 0.5, bell(freq, 5)));
save('win.wav', win);
