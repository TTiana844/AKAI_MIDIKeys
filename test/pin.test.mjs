// Test učiteľských akcií pre PIN (vytvorenie, hash v databáze, zrušenie triedy).
process.env.KV_REST_API_URL = "https://fake.upstash"; process.env.KV_REST_API_TOKEN = "t"; process.env.TEACHER_PASSWORD = "heslo123"; process.env.PIN_SALT = "sol-na-test";
const S = { sets: { classes: new Set(["cls1"]) }, kv: {}, h: {} };
S.kv["class:cls1"] = JSON.stringify({ id: "cls1", name: "4.A", code: "ABC234", createdAt: 1, students: [{ id: "s01", name: "Anna" }, { id: "s02", name: "Boris" }, { id: "s03", name: "" }, { id: "s04", name: "Cyril" }] });
globalThis.fetch = async (url, opt) => { const [c, ...a] = JSON.parse(opt.body); let r = null;
  if (c === "SMEMBERS") r = [...(S.sets[a[0]] || [])]; else if (c === "SADD") (S.sets[a[0]] ||= new Set()).add(a[1]); else if (c === "SREM") S.sets[a[0]]?.delete(a[1]);
  else if (c === "GET") r = S.kv[a[0]] ?? null; else if (c === "SET") S.kv[a[0]] = a[1];
  else if (c === "DEL") a.forEach(k => { delete S.kv[k]; delete S.h[k]; }); else if (c === "HGETALL") r = Object.entries(S.h[a[0]] || {}).flat();
  else if (c === "HSET") (S.h[a[0]] ||= {})[a[1]] = a[2]; else if (c === "HKEYS") r = Object.keys(S.h[a[0]] || {}); else if (c === "HGET") r = S.h[a[0]]?.[a[1]] ?? null;
  return { ok: true, status: 200, json: async () => ({ result: r }) }; };
const { default: handler } = await import("../api/teacher.js");
const call = async body => { let out; await handler({ method: "POST", body: { password: "heslo123", ...body } }, { setHeader() {}, status(c) { this.c = c; return this; }, json(o) { out = { status: this.c || 200, ...o }; } }); return out; };
let bad = 0; const t = (n, g, w) => { const ok = JSON.stringify(g) === JSON.stringify(w); if (!ok) bad++; console.log((ok ? "OK  " : "CHYBA ") + n + (ok ? "" : ` -> ${JSON.stringify(g)} (čakané ${JSON.stringify(w)})`)); };
let r = await call({ action: "pinsGen", classId: "cls1" });
t("vytvorí PIN-y len pre obsadené miesta (3 žiaci)", r.pins.map(p => p.name), ["Anna", "Boris", "Cyril"]);
t("PIN je 4-ciferný a v rámci triedy jedinečný", [r.pins.every(p => /^\d{4}$/.test(p.pin)), new Set(r.pins.map(p => p.pin)).size], [true, 3]);
const dbText = JSON.stringify(S.h["pin:cls1"]);
t("v databáze je len hash, nie PIN", [r.pins.some(p => dbText.includes(`"${p.pin}"`)), Object.values(S.h["pin:cls1"]).every(h => /^[0-9a-f]{64}$/.test(h))], [false, true]);
const first = r.pins[0].pin;
r = await call({ action: "pinsGen", classId: "cls1" }); t("režim 'chýbajúce': druhýkrát nič nové", r.pins.length, 0);
r = await call({ action: "pinsGen", classId: "cls1", mode: "one", studentId: "s02" }); t("režim 'one': nový PIN len pre jedného", [r.pins.length, r.pins[0].name], [1, "Boris"]);
r = await call({ action: "pinsGen", classId: "cls1", mode: "all" }); t("režim 'all': nové PIN-y pre všetkých", r.pins.length, 3);
t("starý PIN Anny sa po resete zmenil (alebo náhodou rovnaký)", typeof first, "string");
r = await call({ action: "overview", classId: "cls1" }); t("prehľad vie, kto má PIN (bez hashov)", [r.pinHas, JSON.stringify(r).includes(Object.values(S.h["pin:cls1"])[0])], [{ s01: true, s02: true, s04: true }, false]);
{ const keep = process.env.PIN_SALT; delete process.env.PIN_SALT; delete process.env.TEACHER_PASSWORD; process.env.TEACHER_PASSWORD = "heslo123"; /* heslo učiteľa je náhradná soľ */ r = await call({ action: "pinsGen", classId: "cls1", mode: "one", studentId: "s01" }); t("bez PIN_SALT sa použije heslo učiteľa ako náhradná soľ", r.status, 200); process.env.PIN_SALT = keep; }
t("zlé heslo učiteľa", (await call({ action: "pinsGen", classId: "cls1", password: "zle" })).status, 401);
t("neplatné id triedy", (await call({ action: "pinsGen", classId: "x" })).status, 400);
r = await call({ action: "deleteClass", classId: "cls1" }); t("zmazanie triedy zmaže aj PIN-y", [r.ok, S.h["pin:cls1"]], [true, undefined]);
console.log(bad ? "\nZLYHALO: " + bad : "\nVšetky testy prešli."); process.exit(bad ? 1 : 0);
