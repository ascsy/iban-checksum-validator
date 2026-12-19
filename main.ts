import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const files = readdirSync(inDir);
const name = files.find((f) => f.endsWith('.in')) || files[0];
const buf = readFileSync(inDir + '/' + name);
const len = buf.length;

// Byte value table: -1 space, -2 other, 0-9 digit value, 10-35 letter value.
const T = new Int16Array(256).fill(-2);
T[32] = -1;
for (let i = 0; i < 10; i++) T[48 + i] = i;
for (let i = 0; i < 26; i++) {
  T[65 + i] = 10 + i;
  T[97 + i] = 10 + i;
}

let out = Buffer.allocUnsafe(len + 1048576);
let o = 0;

let n = 0; // non-space characters seen on this line
let v0 = -2; // value of 1st character
let v1 = -2; // value of 2nd character
let head = 0; // mod-97 value of the first 4 characters, expanded
let tail = 0; // mod-97 value of characters from the 5th on, expanded
let bad = false; // pattern broken
let pending = false; // any byte seen since the last newline

function flush() {
  if (o + 11 > out.length) {
    const bigger = Buffer.allocUnsafe(out.length * 2 + 64);
    out.copy(bigger, 0, 0, o);
    out = bigger;
  }
  let valid = false;
  if (v0 >= 10 && v1 >= 10) {
    out[o++] = 55 + v0;
    out[o++] = 55 + v1;
    // Rearranged number = tail digits followed by the 6 head digits.
    valid = !bad && n >= 15 && n <= 34 && ((tail % 97) * 1000000 + head) % 97 === 1;
  } else {
    out[o++] = 88;
    out[o++] = 88;
  }
  if (valid) {
    out[o++] = 32; out[o++] = 86; out[o++] = 65; out[o++] = 76;
    out[o++] = 73; out[o++] = 68; out[o++] = 10;
  } else {
    out[o++] = 32; out[o++] = 73; out[o++] = 78; out[o++] = 86;
    out[o++] = 65; out[o++] = 76; out[o++] = 73; out[o++] = 68;
    out[o++] = 10;
  }
  n = 0; v0 = -2; v1 = -2; head = 0; tail = 0; bad = false; pending = false;
}

for (let i = 0; i < len; i++) {
  const b = buf[i];
  if (b === 10) {
    flush();
    continue;
  }
  pending = true;
  const v = T[b];
  if (v === -1) continue;
  if (n === 0) v0 = v;
  else if (n === 1) v1 = v;
  if (!bad) {
    if (n < 2) {
      if (v < 10) bad = true;
      else head = head * 100 + v;
    } else if (n < 4) {
      if (v < 0 || v > 9) bad = true;
      else head = head * 10 + v;
    } else if (v < 0) {
      bad = true;
    } else if (v > 9) {
      tail = tail * 100 + v;
      if (tail > 1e12) tail %= 97;
    } else {
      tail = tail * 10 + v;
      if (tail > 1e12) tail %= 97;
    }
  }
  n++;
  if ((bad || n > 34) && n >= 2) {
    // Answer is settled; skip to the end of the line natively.
    const j = buf.indexOf(10, i);
    if (j === -1) {
      i = len;
    } else {
      i = j - 1;
    }
  }
}
if (pending) flush();

writeFileSync(outDir + '/' + (name.endsWith('.in') ? name.slice(0, -3) + '.out' : name + '.out'), out.subarray(0, o));
