// Test ústneho preskúšania: losovanie (prednosť pre označené odovzdania), otázky, ukladanie výsledku.
process.env.KV_REST_API_URL = "https://fake.upstash"; process.env.KV_REST_API_TOKEN = "t"; process.env.TEACHER_PASSWORD = "heslo123"; process.env.ANTHROPIC_API_KEY = "k"; process.env.PIN_SALT = "s";
const S = { sets: { classes: new Set(["cls1"]) }, kv: {}, h: {} };
const names = ["Anna", "Boris", "Cyril", "Dana", "Eva", "Filip"];
S.kv["class:cls1"] = JSON.stringify({ id: "cls1", name: "4.A", code: "ABC234", createdAt: 1, students: names.map((n, i) => ({ id: "s0" + (i + 1), name: n })) });
const att = (grade, extra = {}) => ({ ts: 1, date: "d", time: "t", total: 100 - grade * 10, grade, comm: "Nastavil som 5.7K a 30 fps podľa návodu a exportoval video.", summary: "Dobrá práca", strengths: "S", improvements: "I", ...extra });
const put = (ex, members, a) => { (S.h["subs:midikeys:cls1"] ||= {})[`${ex}|${members.join("+")}`] = JSON.stringify({ exId: ex, members, attempts: [a] }); };
put("2", ["s01"], att(1)); put("2", ["s02"], att(2)); put("2", ["s03"], att(2, { simFlag: true })); put("2", ["s04"], att(4)); put("2", ["s05", "s06"], att(1, { review: true }));
put("1", ["s01"], att(1));
let aiCalls = 0, aiMode = "ok";
globalThis.fetch = async (url, opt) => {
  if (String(url).includes("anthropic")) { aiCalls++; if (aiMode === "fail") return { ok: false, status: 500, json: async () => ({}) }; return { ok: true, status: 200, json: async () => ({ content: [{ type: "tool_use", input: { questions: [{ q: "Prečo si zvolil 5.7K?", a: "Kvôli kvalite pri stitchingu." }, { q: "Ako si nastavil 30 fps?", a: "V nastaveniach záznamu." }, { q: "Čo je FlowState?", a: "Stabilizácia." }] } }] }) }; }
  const [c, ...a] = JSON.parse(opt.body); let r = null;
  if (c === "SMEMBERS") r = [...(S.sets[a[0]] || [])]; else if (c === "GET") r = S.kv[a[0]] ?? null; else if (c === "HGETALL") r = Object.entries(S.h[a[0]] || {}).flat();
  else if (c === "HSET") (S.h[a[0]] ||= {})[a[1]] = a[2]; else if (c === "HDEL") delete (S.h[a[0]] || {})[a[1]]; else if (c === "HKEYS") r = Object.keys(S.h[a[0]] || {}); else if (c === "DEL") a.forEach(k => delete S.h[k]);
  return { ok: true, status: 200, json: async () => ({ result: r }) }; };
const { default: handler } = await import("../api/teacher.js");
const call = async body => { let out; await handler({ method: "POST", body: { password: "heslo123", ...body } }, { setHeader() {}, status(c) { this.c = c; return this; }, json(o) { out = { status: this.c || 200, ...o }; } }); return out; };
let bad = 0; const t = (n, g, w) => { const ok = JSON.stringify(g) === JSON.stringify(w); if (!ok) bad++; console.log((ok ? "OK  " : "CHYBA ") + n + (ok ? "" : ` -> ${JSON.stringify(g)} (čakané ${JSON.stringify(w)})`)); };
let r = await call({ action: "oralPick", classId: "cls1", exId: "2", n: 2, maxGrade: 2 });
t("vhodných je 5 (známka najviac 2; Dana so známkou 4 vypadla)", [r.eligible, r.picked.length], [5, 2]);
t("prednosť majú označené odovzdania (🔁 a 🚩)", r.picked.map(p => p.name).sort(), ["Cyril", "Eva"].sort().length === 2 && r.picked.every(p => p.flagged) ? r.picked.map(p => p.name).sort() : "chyba");
t("pri tíme je uvedený celý tím", r.picked.find(p => p.name === "Eva")?.team ?? r.picked.find(p => p.name === "Filip")?.team, ["Eva", "Filip"]);
t("tri otázky s očakávanou odpoveďou od AI", [r.picked[0].questions.length, !!r.picked[0].questions[0].a, r.picked[0].aiErr], [3, true, null]);
r = await call({ action: "oralPick", classId: "cls1", exId: "2", n: 6, maxGrade: 5 });
t("n=6 a každá známka: vyberie všetkých 6 s odovzdaním", r.picked.length, 6);
r = await call({ action: "oralPick", classId: "cls1", exId: "99" }); t("neznáme cvičenie sa nepreskúšava", r.status, 400);
aiMode = "fail"; r = await call({ action: "oralPick", classId: "cls1", exId: "2", n: 1 }); t("výpadok AI: všeobecné otázky podľa zadania", [r.picked[0].questions.length > 0, !!r.picked[0].aiErr], [true, true]); aiMode = "ok";
r = await call({ action: "oralResult", classId: "cls1", studentId: "s03", exId: "2", result: "fail", note: "nevedel vysvetliť" }); t("uloženie výsledku", r.ok, true);
r = await call({ action: "overview", classId: "cls1" }); t("prehľad vráti výsledok ústneho preskúšania", [r.oral["s03|2"].result, r.oral["s03|2"].note], ["fail", "nevedel vysvetliť"]);
r = await call({ action: "oralPick", classId: "cls1", exId: "2", n: 6, maxGrade: 5 }); t("už preskúšaný žiak sa znova nelosuje", r.picked.some(p => p.name === "Cyril"), false);
r = await call({ action: "oralResult", classId: "cls1", studentId: "s03", exId: "2", result: null }); r = await call({ action: "overview", classId: "cls1" }); t("zrušenie výsledku", r.oral["s03|2"], undefined);
t("neplatný výsledok", (await call({ action: "oralResult", classId: "cls1", studentId: "s03", exId: "2", result: "hmm" })).status, 400);
console.log(bad ? "\nZLYHALO: " + bad : "\nVšetky testy prešli."); process.exit(bad ? 1 : 0);
