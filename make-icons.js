// Tạo logo "Từ Trong Câu": một trang vở ô ly có lề đỏ, ba dòng chữ,
// một từ được tô vàng và một chỗ trống để điền.
// Chạy:  node make-icons.js   (chỉ dùng thư viện có sẵn của Node, không cần cài gì)
const fs = require("fs");
const zlib = require("zlib");

// Toạ độ trên lưới 64×64.
const TILE = { x: 0, y: 0, w: 64, h: 64, r: 14, c: "#5A3BC6" };
const SHAPES = [
  { x: 0, y: 8, w: 64, h: 0.8, r: 0, c: "#FFFFFF", a: 0.1 },   // dòng kẻ ô ly
  { x: 0, y: 16, w: 64, h: 0.8, r: 0, c: "#FFFFFF", a: 0.1 },
  { x: 0, y: 48, w: 64, h: 0.8, r: 0, c: "#FFFFFF", a: 0.1 },
  { x: 0, y: 56, w: 64, h: 0.8, r: 0, c: "#FFFFFF", a: 0.1 },
  { x: 13.5, y: 0, w: 2.2, h: 64, r: 0, c: "#FF8E8E", a: 0.95 }, // lề đỏ của vở
  { x: 22, y: 18, w: 13, h: 6, r: 3, c: "#FFFFFF", a: 0.95 },    // dòng 1
  { x: 38, y: 18, w: 14, h: 6, r: 3, c: "#FFFFFF", a: 0.95 },
  { x: 22, y: 29, w: 8, h: 6, r: 3, c: "#FFFFFF", a: 0.95 },     // dòng 2
  { x: 33, y: 27.5, w: 21, h: 9, r: 3.5, c: "#FFE47A", a: 1 },   // từ được tô vàng
  { x: 22, y: 40, w: 16, h: 6, r: 3, c: "#FFFFFF", a: 0.95 },    // dòng 3
  { x: 41, y: 44.2, w: 12, h: 2.6, r: 1.3, c: "#FFFFFF", a: 0.95 } // chỗ trống
];

const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
function inside(px, py, s) {
  if (px < s.x || px > s.x + s.w || py < s.y || py > s.y + s.h) return false;
  if (!s.r) return true;
  const cx = Math.min(Math.max(px, s.x + s.r), s.x + s.w - s.r);
  const cy = Math.min(Math.max(py, s.y + s.r), s.y + s.h - s.r);
  return (px - cx) ** 2 + (py - cy) ** 2 <= s.r * s.r;
}

// rounded = góc bo trong suốt (favicon); false = phủ kín ô vuông (iOS và Android tự bo góc).
function render(size, rounded) {
  const SS = 4, out = Buffer.alloc(size * size * 4);
  const tile = rounded ? TILE : { ...TILE, r: 0 };
  const shapes = SHAPES.map(s => ({ ...s, rgb: hex(s.c) }));
  const tileRgb = hex(TILE.c);
  for (let py = 0; py < size; py++) for (let px = 0; px < size; px++) {
    let R = 0, G = 0, B = 0, A = 0;
    for (let i = 0; i < SS; i++) for (let j = 0; j < SS; j++) {
      const u = (px + (i + 0.5) / SS) / size * 64, v = (py + (j + 0.5) / SS) / size * 64;
      if (!inside(u, v, tile)) continue;
      let [r, g, b] = tileRgb;
      for (const s of shapes) if (inside(u, v, s)) {
        r = r * (1 - s.a) + s.rgb[0] * s.a; g = g * (1 - s.a) + s.rgb[1] * s.a; b = b * (1 - s.a) + s.rgb[2] * s.a;
      }
      R += r; G += g; B += b; A += 1;
    }
    const k = (py * size + px) * 4;
    if (A) { out[k] = Math.round(R / A); out[k + 1] = Math.round(G / A); out[k + 2] = Math.round(B / A); }
    out[k + 3] = Math.round(A / (SS * SS) * 255);
  }
  return png(size, size, out);
}

const CRC = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
function crc32(buf) { let c = 0xffffffff; for (const b of buf) c = CRC[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function png(w, h, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
}

function svg() {
  const rect = s => `<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}"${s.r ? ` rx="${s.r}"` : ""} fill="${s.c}"${s.a != null && s.a < 1 ? ` fill-opacity="${s.a}"` : ""}/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><clipPath id="t"><rect width="64" height="64" rx="14"/></clipPath><g clip-path="url(#t)">${rect({ ...TILE, r: 0 })}${SHAPES.map(rect).join("")}</g></svg>\n`;
}

fs.mkdirSync("icons", { recursive: true });
fs.writeFileSync("icons/favicon.svg", svg());
fs.writeFileSync("icons/icon-192.png", render(192, true));
fs.writeFileSync("icons/icon-512.png", render(512, true));
fs.writeFileSync("icons/icon-maskable-512.png", render(512, false));
fs.writeFileSync("icons/apple-touch-icon.png", render(180, false));
fs.writeFileSync("icons/favicon-32.png", render(32, true));
console.log("Đã tạo icons/ (favicon.svg, icon-192, icon-512, icon-maskable-512, apple-touch-icon, favicon-32)");
console.log(svg());
