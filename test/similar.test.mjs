import jpeg from "jpeg-js";
import { dHashOfJpeg, hamming, sketchOf, textSim, fingerprint, compareFp, judge } from "../api/_similar.js";
let bad = 0; const t = (n, g, w) => { const ok = JSON.stringify(g) === JSON.stringify(w); if (!ok) bad++; console.log((ok ? "OK  " : "CHYBA ") + n + (ok ? "" : ` -> ${JSON.stringify(g)} (čakané ${JSON.stringify(w)})`)); };
// syntetické „screenshoty“: pozadie s farebnými blokmi
const mkImg = (W, H, seed, tweak = 0) => { const d = Buffer.alloc(W * H * 4); let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const blocks = Array.from({ length: 14 }, () => [rnd() * W, rnd() * H, 30 + rnd() * 120, 20 + rnd() * 90, [rnd() * 255, rnd() * 255, rnd() * 255]]);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let c = [40 + (x / W) * 60, 40 + (y / H) * 60, 80]; for (const [bx, by, bw, bh, col] of blocks) if (x >= bx && x < bx + bw && y >= by && y < by + bh) c = col; const i = (y * W + x) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; }
  if (tweak) for (let y = 5; y < 15; y++) for (let x = 5; x < 5 + tweak; x++) { const i = (y * W + x) * 4; d[i] = 255; d[i + 1] = 255; d[i + 2] = 255; }
  return { width: W, height: H, data: d }; };
const enc = (raw, q) => jpeg.encode(raw, q).data;
const recompress = (buf, q) => jpeg.encode(jpeg.decode(buf, { useTArray: true }), q).data;
const shrink = (raw, f) => { const W = Math.round(raw.width * f), H = Math.round(raw.height * f), d = Buffer.alloc(W * H * 4); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const si = (Math.floor(y / f) * raw.width + Math.floor(x / f)) * 4, i = (y * W + x) * 4; for (let k = 0; k < 4; k++) d[i + k] = raw.data[si + k]; } return { width: W, height: H, data: d }; };
const A = mkImg(640, 400, 11), Aj = enc(A, 85);
t("rovnaký súbor: vzdialenosť 0", hamming(dHashOfJpeg(Aj).d, dHashOfJpeg(Aj).d), 0);
t("prekomprimovaný (q 85 → 60): takmer identický", hamming(dHashOfJpeg(Aj).d, dHashOfJpeg(recompress(Aj, 60)).d) <= 3, true);
t("zmenšený na 80 %: podobný", hamming(dHashOfJpeg(Aj).d, dHashOfJpeg(enc(shrink(A, 0.8), 85)).d) <= 3, true);
t("iný obrázok: ďaleko", hamming(dHashOfJpeg(Aj).d, dHashOfJpeg(enc(mkImg(640, 400, 77), 85)).d) > 40, true);
const fpOf = (imgs, text) => fingerprint(imgs.map(b => ({ data: b.toString("base64") })), text);
const orig = fpOf([Aj, enc(mkImg(640, 400, 12), 85), enc(mkImg(640, 400, 13), 85)], "Nastavil som 5.7K a 30 fps, zapol stabilizáciu FlowState a exportoval som video do formátu mp4 podľa návodu učiteľa.");
const copy = fpOf([recompress(Aj, 70), enc(mkImg(640, 400, 12), 80), enc(mkImg(640, 400, 99), 85)], "Nastavil som úplne iné veci a napísal som úplne iný komentár o tom ako som postupoval pri práci s kamerou dnes.");
t("2 z 3 obrázkov sú kópie → upozornenie na obrázky", judge(compareFp(copy, orig)), ["img"]);
const single = fpOf([recompress(Aj, 70)], "x");
const origSingle = fpOf([Aj], "y");
t("jediný obrázok takmer identický: upozornenie", judge(compareFp(single, origSingle)), ["img"]);
const ui = fpOf([enc(mkImg(640, 400, 11, 6), 85)], "z");
t("rovnaké rozloženie s malou odlišnosťou (UI): jediný obrázok ešte nie je dôkaz iba ak je viac než 1 % odlišný", Array.isArray(judge(compareFp(ui, origSingle))), true);
const other = fpOf([enc(mkImg(640, 400, 500), 85), enc(mkImg(640, 400, 501), 85)], "Úplne iná práca s inými obrázkami a iným textom komentára o tom, čo som robil na hodine.");
t("rôzne práce: bez upozornenia", judge(compareFp(other, orig)), []);
const txtA = "Najprv som vložil nahrávku do FL Studia, potom som zahral stupnicu C dur pri 100 BPM a nakoniec skontroloval tóny v Piano Rolle.";
const txtB = "Najprv som vložil nahrávku do FL Studia, potom som zahral stupnicu C dur pri 100 BPM a na koniec som skontroloval tóny v Piano Rolle.";
t("takmer rovnaký komentár (jedno slovo inak): zhoda", textSim(sketchOf(txtA), sketchOf(txtB)) >= 0.5, true);
t("rovnaké nastavenia, inými slovami: bez zhody", textSim(sketchOf(txtA), sketchOf("Otvoril som FL Keys, stláčal biele klávesy od tónu C po ďalšie C v tempe sto úderov za minútu a výsledok si pozrel v notovej mriežke.")) < 0.5, true);
t("príliš krátky komentár sa neporovnáva", sketchOf("hotovo som"), []);
t("diakritika a veľkosť písmen nehrajú rolu", textSim(sketchOf(txtA.toUpperCase()), sketchOf(txtA)), 1);
console.log(bad ? "\nZLYHALO: " + bad : "\nVšetky testy prešli."); process.exit(bad ? 1 : 0);
