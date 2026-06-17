import sharp from "sharp";
import os from "node:os";
import path from "node:path";

const SZ = 1024, C = 512, R = 290, DR = 96;
const dl = path.join(os.homedir(), "Downloads");
const top = [C, C - R], lr = [C + R * 0.866, C + R * 0.5], ll = [C - R * 0.866, C + R * 0.5];

// shared: soft contact shadow + curvature vignette (rounds any fill into a sphere)
const shared = `
  <radialGradient id="sh" cx="50%" cy="50%" r="50%">
    <stop offset="0%" stop-color="#000" stop-opacity="0.20"/>
    <stop offset="62%" stop-color="#000" stop-opacity="0.07"/>
    <stop offset="100%" stop-color="#000" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="round" cx="44%" cy="40%" r="60%">
    <stop offset="55%" stop-color="#000" stop-opacity="0"/>
    <stop offset="100%" stop-color="#000" stop-opacity="0.30"/>
  </radialGradient>`;

function shadow(cx, cy) {
  return `<ellipse cx="${cx}" cy="${cy + DR * 0.74}" rx="${DR * 0.92}" ry="${DR * 0.26}" fill="url(#sh)"/>`;
}
function dot(cx, cy, grad, { round = true, rim, r = DR } = {}) {
  const rimStroke = rim ? `<circle cx="${cx}" cy="${cy}" r="${r - 1}" fill="none" stroke="${rim}" stroke-width="2" opacity="0.5"/>` : "";
  const curve = round ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#round)"/>` : "";
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${grad})"/>${curve}${rimStroke}`;
}
const frame = (defs, body, ringW = 3, ringOp = 0.30, ringColor = "#14171F") =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${SZ}" height="${SZ}" viewBox="0 0 ${SZ} ${SZ}"><defs>${shared}${defs}</defs>
    <rect width="${SZ}" height="${SZ}" fill="#ffffff"/>
    <circle cx="${C}" cy="${C}" r="${R + 30}" fill="none" stroke="${ringColor}" stroke-width="${ringW}" opacity="${ringOp}"/>
    ${body}</svg>`;

// ---- MATTE: tinted radial form-shading, no highlight ----
const mDefs = `
  <radialGradient id="mg" cx="45%" cy="40%" r="68%"><stop offset="0%" stop-color="#dcbd83"/><stop offset="55%" stop-color="#C9A56C"/><stop offset="100%" stop-color="#9c7c49"/></radialGradient>
  <radialGradient id="mi" cx="45%" cy="40%" r="72%"><stop offset="0%" stop-color="#363c48"/><stop offset="55%" stop-color="#1a1e27"/><stop offset="100%" stop-color="#090b10"/></radialGradient>`;
const matte = frame(mDefs, `
  ${shadow(...lr)}${shadow(...ll)}${shadow(...top)}
  ${dot(...lr, "mi", { round: false })}${dot(...ll, "mi", { round: false })}${dot(...top, "mg", { round: false })}
  <circle cx="${C}" cy="${C}" r="30" fill="url(#mi)"/>`);

// ---- POLISHED METAL: vertical metal gradient + curvature vignette ----
const meDefs = `
  <linearGradient id="eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f3e7c6"/><stop offset="20%" stop-color="#dcc088"/><stop offset="46%" stop-color="#C9A56C"/><stop offset="60%" stop-color="#a9844c"/><stop offset="80%" stop-color="#e3cd92"/><stop offset="100%" stop-color="#7c5f33"/></linearGradient>
  <linearGradient id="ei" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#737a89"/><stop offset="18%" stop-color="#3d434f"/><stop offset="46%" stop-color="#1b1f28"/><stop offset="62%" stop-color="#0c0e13"/><stop offset="80%" stop-color="#4b515d"/><stop offset="100%" stop-color="#05060a"/></linearGradient>`;
const metal = frame(meDefs, `
  ${shadow(...lr)}${shadow(...ll)}${shadow(...top)}
  ${dot(...lr, "ei")}${dot(...ll, "ei")}${dot(...top, "eg")}
  <circle cx="${C}" cy="${C}" r="30" fill="url(#ei)"/>`, 3, 0.34);

// ---- GLASS / JEWEL: light-tinted center, defined rim, translucent feel ----
const gDefs = `
  <radialGradient id="gg" cx="50%" cy="42%" r="70%"><stop offset="0%" stop-color="#fbf2db"/><stop offset="48%" stop-color="#e7cd97"/><stop offset="100%" stop-color="#C9A56C"/></radialGradient>
  <radialGradient id="gi" cx="50%" cy="42%" r="74%"><stop offset="0%" stop-color="#6b7180"/><stop offset="45%" stop-color="#2a2f3a"/><stop offset="100%" stop-color="#14171F"/></radialGradient>`;
const glass = frame(gDefs, `
  ${shadow(...lr)}${shadow(...ll)}${shadow(...top)}
  ${dot(...lr, "gi", { round: false, rim: "#0a0c11" })}${dot(...ll, "gi", { round: false, rim: "#0a0c11" })}${dot(...top, "gg", { round: false, rim: "#9c7c49" })}
  <circle cx="${C}" cy="${C}" r="30" fill="url(#gi)"/>`);

// ---- ULTRA-CRISP FLAT: bold solids, hard edges, high-contrast ring ----
const flat = frame("", `
  <circle cx="${lr[0]}" cy="${lr[1]}" r="${DR}" fill="#14171F"/>
  <circle cx="${ll[0]}" cy="${ll[1]}" r="${DR}" fill="#14171F"/>
  <circle cx="${top[0]}" cy="${top[1]}" r="${DR}" fill="#C9A56C"/>
  <circle cx="${C}" cy="${C}" r="30" fill="#14171F"/>`, 4, 0.5);

for (const [name, svg] of [["metal", metal], ["matte", matte], ["glass", glass], ["flat", flat]]) {
  const out = path.join(dl, `bitooda-logo-${name}.png`);
  await sharp(Buffer.from(svg)).png().toFile(out);
  console.log("wrote", out);
}
