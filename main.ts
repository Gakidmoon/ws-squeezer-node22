const fs = require('node:fs');

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = fs.readdirSync(inputDir)[0];
const buf = fs.readFileSync(inputDir + '/' + name);
const out = Buffer.allocUnsafe(buf.length);
const n = buf.length;
let i = 0;
let j = 0;
while (i < n) {
  const b = buf[i];
  if (b === 32 || b === 9) {
    let k = i + 1;
    while (k < n && (buf[k] === 32 || buf[k] === 9)) k++;
    if (j !== 0 && out[j - 1] !== 10 && k !== n && buf[k] !== 10) out[j++] = 32;
    i = k;
  } else {
    out[j++] = b;
    i++;
  }
}
const outName = name.endsWith('.in') ? name.slice(0, -3) + '.out' : name + '.out';
fs.writeFileSync(outputDir + '/' + outName, out.subarray(0, j));
