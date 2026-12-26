import http from "node:http";
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import os from "node:os";
import path_ from "node:path";
import { adminPage, adminLoginPage, landingPage, painelPage, privacyPage, resetPage, statusPage } from "./pages.js";

const PORT = process.env.PORT || 8080;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "";
const db = new DatabaseSync(process.env.DB_PATH || "./data.db");
try { db.exec("PRAGMA journal_mode=WAL; PRAGMA synchronous=NORMAL; PRAGMA busy_timeout=5000;"); } catch {}

db.exec(`
CREATE TABLE IF NOT EXISTS customers(id INTEGER PRIMARY KEY, name TEXT, email TEXT, created_at INTEGER, pass TEXT, key_once TEXT);
CREATE TABLE IF NOT EXISTS settings(name TEXT PRIMARY KEY, value TEXT);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, customer_id INTEGER, expires_at INTEGER);
CREATE TABLE IF NOT EXISTS packs(id INTEGER PRIMARY KEY, name TEXT, tokens REAL, price_cents INTEGER, days INTEGER, daily_limit REAL, active INTEGER DEFAULT 1);
CREATE TABLE IF NOT EXISTS orders(id INTEGER PRIMARY KEY, customer_id INTEGER, pack_id INTEGER, status TEXT DEFAULT 'pending',
  price_cents INTEGER, tokens REAL, days INTEGER, daily_limit REAL, mp_id TEXT, pix_code TEXT, pix_qr TEXT, created_at INTEGER, paid_at INTEGER);
CREATE TABLE IF NOT EXISTS keys(id INTEGER PRIMARY KEY, customer_id INTEGER, hash TEXT UNIQUE, prefix TEXT,
  balance REAL, expires_at INTEGER, daily_limit REAL, revoked INTEGER DEFAULT 0, created_at INTEGER, mults TEXT);
CREATE TABLE IF NOT EXISTS usage(id INTEGER PRIMARY KEY, key_id INTEGER, model TEXT, input_tokens INTEGER,
  output_tokens INTEGER, credits REAL, cost_usd REAL, created_at INTEGER);
CREATE TABLE IF NOT EXISTS models(id TEXT PRIMARY KEY, label TEXT, mult REAL,
  cost_in REAL, cost_out REAL, cost_cr REAL, enabled INTEGER DEFAULT 1);
`);
db.exec("CREATE TABLE IF NOT EXISTS geo(ip TEXT PRIMARY KEY, cc TEXT, country TEXT, region TEXT, city TEXT, isp TEXT, at INTEGER)");
for (const sql of ["ALTER TABLE keys ADD COLUMN last4 TEXT", "ALTER TABLE packs ADD COLUMN tag TEXT", "ALTER TABLE packs ADD COLUMN once INTEGER DEFAULT 0", "ALTER TABLE packs ADD COLUMN featured INTEGER DEFAULT 0", "ALTER TABLE customers ADD COLUMN pass TEXT", "ALTER TABLE customers ADD COLUMN key_once TEXT", "ALTER TABLE orders ADD COLUMN paid_by TEXT", "ALTER TABLE orders ADD COLUMN note TEXT", "ALTER TABLE usage ADD COLUMN ip TEXT", "ALTER TABLE keys ADD COLUMN last_ip TEXT", "ALTER TABLE keys ADD COLUMN last_seen INTEGER", "ALTER TABLE customers ADD COLUMN signup_ip TEXT", "ALTER TABLE customers ADD COLUMN login_ip TEXT", "ALTER TABLE customers ADD COLUMN login_at INTEGER", "ALTER TABLE customers ADD COLUMN phone TEXT", "ALTER TABLE orders ADD COLUMN coupon_id INTEGER", "ALTER TABLE orders ADD COLUMN discount_cents INTEGER", "ALTER TABLE keys ADD COLUMN rpm_limit INTEGER", "ALTER TABLE keys ADD COLUMN win_limit REAL", "ALTER TABLE keys ADD COLUMN name TEXT"]) { try { db.exec(sql); } catch {} }
db.exec("CREATE TABLE IF NOT EXISTS password_resets(token TEXT PRIMARY KEY, customer_id INTEGER, expires_at INTEGER, used INTEGER DEFAULT 0)");
db.exec("CREATE TABLE IF NOT EXISTS alerts(kind TEXT, ref_id INTEGER, at INTEGER, PRIMARY KEY(kind, ref_id))");
db.exec("CREATE TABLE IF NOT EXISTS visits(ts INTEGER, ip TEXT)");
db.exec("CREATE TABLE IF NOT EXISTS events(id INTEGER PRIMARY KEY, ts INTEGER, key_id INTEGER, model TEXT, status INTEGER, ms INTEGER, kind TEXT); CREATE INDEX IF NOT EXISTS ev_ts ON events(ts)");
db.exec("CREATE TABLE IF NOT EXISTS admin_log(id INTEGER PRIMARY KEY, ts INTEGER, ip TEXT, action TEXT, detail TEXT)");
db.exec(`CREATE TABLE IF NOT EXISTS coupons(id INTEGER PRIMARY KEY, code TEXT UNIQUE, kind TEXT DEFAULT 'percent', value REAL, max_uses INTEGER DEFAULT 0,
  expires_at INTEGER, pack_id INTEGER, owner TEXT, commission_pct REAL DEFAULT 0, active INTEGER DEFAULT 1, created_at INTEGER)`);
// índices: sem eles cada chamada do gateway e cada tela do admin varre a tabela usage inteira
for (const sql of ["CREATE INDEX IF NOT EXISTS ix_usage_key_time ON usage(key_id, created_at)", "CREATE INDEX IF NOT EXISTS ix_usage_time ON usage(created_at)", "CREATE INDEX IF NOT EXISTS ix_orders_customer ON orders(customer_id)", "CREATE INDEX IF NOT EXISTS ix_orders_status ON orders(status, paid_at)", "CREATE INDEX IF NOT EXISTS ix_keys_customer ON keys(customer_id)"]) { try { db.exec(sql); } catch {} }
db.exec("CREATE UNIQUE INDEX IF NOT EXISTS customers_email ON customers(email) WHERE email<>''");
if (!db.prepare("SELECT 1 FROM packs").get()) {
  const p = db.prepare("INSERT INTO packs(name,tokens,price_cents,days,daily_limit) VALUES(?,?,?,?,?)");
  p.run("Pack 100M", 100e6, 15000, 0, null); // preços de exemplo: ajuste no admin
  p.run("Pack 500M", 500e6, 65000, 0, null);
  p.run("Pack 1B", 1e9, 120000, 0, null);
  db.exec("UPDATE packs SET featured=1 WHERE name='Pack 500M'");
  db.prepare("INSERT INTO packs(name,tokens,price_cents,days,once) VALUES(?,?,?,?,1)").run("Pack de teste", 25e6, 999, 0);
}
// mult = quantos tokens vendidos cada token real gasta. cost_* = seu custo real em US$/MTok
// (entrada, saída, leitura de cache). IDs e preços: confira em docs.claude.com e ajuste no admin.
if (!db.prepare("SELECT 1 FROM models").get()) {
  const ins = db.prepare("INSERT INTO models VALUES(?,?,?,?,?,?,1)");
  // modelos liberados na conta GhostCLI; custos são estimativas (o plano é fixo)
  ins.run("claude-opus-5-5", "Opus 5.5", 2, 4, 20, 0.2);
  ins.run("claude-opus-5", "Opus 5", 2, 4, 20, 0.2);
  ins.run("claude-opus-5-thinking", "Opus 5 Thinking", 2, 4, 20, 0.2);
  ins.run("claude-opus-4-8", "Opus 4.8", 2, 4, 20, 0.2);
  ins.run("claude-opus-4-7", "Opus 4.7", 2, 4, 20, 0.2);
  ins.run("claude-fable-5-2", "Fable 5.2", 4, 8, 40, 0.2);
  ins.run("claude-fable-5-1", "Fable 5.1", 4, 8, 40, 0.2);
  ins.run("claude-fable-5", "Fable 5", 4, 8, 40, 0.2);
  ins.run("gpt-6-astra", "GPT-6 Astra", 2, 4, 20, 0.2);
  ins.run("gpt-6-reasoning-pro", "GPT-6 Reasoning Pro", 2, 4, 20, 0.2);
  ins.run("gpt-6-sol", "GPT-6 Sol", 2, 4, 20, 0.2);
  ins.run("gpt-6-2-sol", "GPT-6.2 Sol", 2, 4, 20, 0.2);
  ins.run("gpt-6-2-astra", "GPT-6.2 Astra", 2, 4, 20, 0.2);
  ins.run("gpt-5-6-sol", "GPT-5.6 Sol", 2, 4, 20, 0.2);
  ins.run("gpt-5-6-luna", "GPT-5.6 Luna", 2, 4, 20, 0.2);
  db.prepare("UPDATE models SET enabled=0 WHERE id LIKE 'gpt-%'").run(); // GPT fica para depois
}
// modelos reais da conta GhostCLI (migração única; depois disso o admin manda)
if (!db.prepare("SELECT 1 FROM settings WHERE name='MODELS_GHOSTCLI_V1'").get()) {
  const up = db.prepare("INSERT INTO models VALUES(?,?,?,?,?,?,1) ON CONFLICT(id) DO UPDATE SET label=excluded.label, enabled=1");
  up.run("claude-opus-5-6", "Opus 5.6", 2, 4, 20, 0.2);
  up.run("claude-sonnet-5-5", "Sonnet 5.5", 1, 2, 10, 0.1);
  up.run("claude-fable-5.2", "Fable 5.2", 4, 8, 40, 0.2);
  db.prepare("UPDATE models SET enabled=0 WHERE id NOT IN ('claude-opus-5-6','claude-sonnet-5-5','claude-fable-5.2')").run();
  db.prepare("INSERT INTO settings VALUES('MODELS_GHOSTCLI_V1','1')").run();
}
const multOf = (k, m) => { try { return JSON.parse(k.mults || "{}")[m.id] ?? m.mult; } catch { return m.mult; } };
const multsNow = () => JSON.stringify(Object.fromEntries(db.prepare("SELECT id,mult FROM models").all().map((r) => [r.id, r.mult])));


// ---------- configurações (conexões editáveis no admin; segredos criptografados) ----------
const SETTINGS = {
  ANTHROPIC_API_KEY: { secret: true }, ANTHROPIC_BASE_URL: {}, MERCADOPAGO_ACCESS_TOKEN: { secret: true }, PUBLIC_URL: {},
  USD_BRL: {}, PIX_FEE_PCT: {}, RPM_LIMIT: {}, WINDOW_HOURS: {}, WINDOW_INPUT_LIMIT: {}, FIXED_COST_BRL: {}, TELEGRAM_BOT_TOKEN: { secret: true }, TELEGRAM_CHAT_ID: {}, GEO_ENABLED: {}, GOOGLE_CLIENT_ID: {}, GOOGLE_CLIENT_SECRET: { secret: true }, PRIVACY_TEXT: {}, BUSINESS_NAME: {}, BUSINESS_DOC: {}, MAX_OUTPUT_TOKENS: {}, SITE_BRAND: {}, SITE_HEADLINE: {}, SITE_SUB: {}, SITE_CONTACT: {}, RESEND_API_KEY: { secret: true }, EMAIL_FROM: {},
};
let _sk = null; // scrypt é lento de propósito: calcular uma vez só
const settingsKey = () => (_sk ||= crypto.scryptSync(process.env.SETTINGS_SECRET || ADMIN_PASSWORD || "no-secret", "gw-settings", 32));
const encrypt = (t) => { const iv = crypto.randomBytes(12), c = crypto.createCipheriv("aes-256-gcm", settingsKey(), iv); const e = Buffer.concat([c.update(t, "utf8"), c.final()]); return "v1:" + [iv, c.getAuthTag(), e].map((b) => b.toString("base64")).join(":"); };
const decrypt = (v) => { try { const [, a, b, c] = v.split(":"); const d = crypto.createDecipheriv("aes-256-gcm", settingsKey(), Buffer.from(a, "base64")); d.setAuthTag(Buffer.from(b, "base64")); return Buffer.concat([d.update(Buffer.from(c, "base64")), d.final()]).toString("utf8"); } catch { return ""; } };
const getDb = (n) => { const r = db.prepare("SELECT value FROM settings WHERE name=?").get(n); if (!r) return null; return SETTINGS[n]?.secret ? decrypt(r.value) : r.value; };
const cfg = (n) => getDb(n) || process.env[n] || (n === "PUBLIC_URL" && process.env.RAILWAY_PUBLIC_DOMAIN ? "https://" + process.env.RAILWAY_PUBLIC_DOMAIN : "") || (n === "ANTHROPIC_BASE_URL" ? "https://api.anthropic.com" : n === "USD_BRL" ? "5.5" : "");
const MP = () => cfg("MERCADOPAGO_ACCESS_TOKEN");
const setCfg = (n, v) => {
  if (!SETTINGS[n]) return;
  if (v === "__clear__" || v === "") { if (v === "__clear__" || !SETTINGS[n].secret) db.prepare("DELETE FROM settings WHERE name=?").run(n); return; }
  db.prepare("INSERT INTO settings VALUES(?,?) ON CONFLICT(name) DO UPDATE SET value=excluded.value").run(n, SETTINGS[n].secret ? encrypt(String(v)) : String(v));
};

const now = () => Date.now();
const sha = (s) => crypto.createHash("sha256").update(s).digest("hex");
const json = (res, code, obj, h = {}) => {
  res.writeHead(code, { "content-type": "application/json", ...h });
  res.end(JSON.stringify(obj));
};
const html = (res, s) => { res.writeHead(200, { "content-type": "text/html; charset=utf-8" }); res.end(s); };
const body = (req) => new Promise((ok) => {
  const c = []; req.on("data", (d) => c.push(d)); req.on("end", () => ok(Buffer.concat(c)));
});
const apiErr = (res, code, type, message) => json(res, code, { type: "error", error: { type, message } });

function keyFrom(req) {
  const k = req.headers["x-api-key"] || (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!k) return null;
  return db.prepare("SELECT * FROM keys WHERE hash=?").get(sha(k)) || null;
}
// limite de ritmo: tokens de entrada reais nas últimas N horas (janela deslizante), renova sozinho
const windowCfg = () => {
  const h = Number(cfg("WINDOW_HOURS")), l = cfg("WINDOW_INPUT_LIMIT");
  return { hours: h > 0 ? h : 2, limit: l === "" ? 100e6 : Math.max(0, Number(l) || 0) };
};
const windowUsage = (keyId, over) => {
  const w = windowCfg(); if (over != null) w.limit = Math.max(0, Number(over) || 0);
  const since = Date.now() - w.hours * 3600e3;
  const r = db.prepare("SELECT COALESCE(SUM(input_tokens),0) s, MIN(created_at) first FROM usage WHERE key_id=? AND created_at>=?").get(keyId, since);
  return { hours: w.hours, limit: w.limit, used: r.s, resets_at: r.first ? r.first + w.hours * 3600e3 : null };
};
const usedToday = (keyId) => {
  const d = new Date(); d.setHours(0, 0, 0, 0);
  return db.prepare("SELECT COALESCE(SUM(credits),0) s FROM usage WHERE key_id=? AND created_at>=?").get(keyId, d.getTime()).s;
};

// ---------- IP e localização aproximada (cache em tabela geo; consulta ip-api.com) ----------
const clientIp = (req) => String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim().replace(/^::ffff:/, "").slice(0, 60);
const isLocalIp = (ip) => !ip || /^(::1$|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|f[cd][0-9a-f]{2}:|fe80:|localhost)/i.test(ip);
async function resolveGeo(ips, max = 8) {
  if (cfg("GEO_ENABLED") === "0") return;
  const todo = [...new Set(ips)].filter((ip) => ip && !isLocalIp(ip) && !db.prepare("SELECT 1 FROM geo WHERE ip=?").get(ip)).slice(0, max);
  await Promise.all(todo.map(async (ip) => {
    try {
      const r = await fetch(`http://ip-api.com/json/${encodeURIComponent(ip)}?fields=status,countryCode,country,regionName,city,isp&lang=pt-BR`, { signal: AbortSignal.timeout(3000) });
      const g = await r.json();
      if (g.status === "success") db.prepare("INSERT OR REPLACE INTO geo(ip,cc,country,region,city,isp,at) VALUES(?,?,?,?,?,?,?)").run(ip, g.countryCode, g.country, g.regionName, g.city, g.isp, now());
    } catch {}
  }));
}
function geoOf(ip) {
  if (!ip) return null;
  if (isLocalIp(ip)) return { ip, cc: "", country: "Rede local", region: "", city: "", isp: "" };
  const g = db.prepare("SELECT * FROM geo WHERE ip=?").get(ip);
  return g ? { ip, ...g } : { ip, cc: "", country: "", region: "", city: "", isp: "" };
}

// ---------- limite de requisições por minuto, por chave (janela deslizante em memória) ----------
const rpmHits = new Map();
function rpmCheck(keyId, over) {
  const raw = cfg("RPM_LIMIT"), limit = over != null ? Math.max(0, Math.floor(Number(over)) || 0) : raw === "" ? 60 : Math.floor(Number(raw)) || 0;
  if (limit <= 0) return null;
  const t = Date.now(), arr = (rpmHits.get(keyId) || []).filter((x) => t - x < 60000);
  if (arr.length >= limit) { rpmHits.set(keyId, arr); return Math.max(1, Math.ceil((60000 - (t - arr[0])) / 1000)); }
  arr.push(t); rpmHits.set(keyId, arr);
  return null;
}
setInterval(() => { const t = Date.now(); for (const [k, v] of rpmHits) if (!v.some((x) => t - x < 60000)) rpmHits.delete(k); }, 60000).unref();
function checkKey(k) {
  if (!k) return [401, "authentication_error", "Chave inválida."];
  if (k.revoked) return [403, "permission_error", "Chave revogada."];
  if (k.expires_at && k.expires_at < now()) return [403, "permission_error", "Pacote expirado."];
  if (k.balance <= 0) return [402, "billing_error", "Saldo de créditos esgotado."];
  if (k.daily_limit && usedToday(k.id) >= k.daily_limit) return [429, "rate_limit_error", "Limite diário atingido."];
  return null;
}
function charge(k, m, u) {
  const inp = u.input_tokens || 0, cr = u.cache_read_input_tokens || 0, cc = u.cache_creation_input_tokens || 0, out = u.output_tokens || 0;
  const real = inp + cr + cc + out;
  const sold = real * multOf(k, m);
  const cost = (inp * m.cost_in + cc * m.cost_in * 1.25 + cr * m.cost_cr + out * m.cost_out) / 1e6;
  db.prepare("UPDATE keys SET balance=MAX(0,balance-?) WHERE id=?").run(sold, k.id);
  db.prepare("INSERT INTO usage(key_id,model,input_tokens,output_tokens,credits,cost_usd,created_at,ip) VALUES(?,?,?,?,?,?,?,?)")
    .run(k.id, m.id, inp + cr + cc, out, sold, cost, now(), k.ip || null);
  // aviso de saldo baixo: no máximo 1 e-mail por dia por chave
  try {
    const after = db.prepare("SELECT * FROM keys WHERE id=?").get(k.id);
    if (after && after.balance > 0 && after.balance < 5e6) {
      const last = db.prepare("SELECT at FROM alerts WHERE kind='low' AND ref_id=?").get(k.id);
      if (!last || now() - last.at > 864e5) {
        db.prepare("INSERT INTO alerts VALUES('low',?,?) ON CONFLICT(kind,ref_id) DO UPDATE SET at=excluded.at").run(k.id, now());
        const c = db.prepare("SELECT * FROM customers WHERE id=?").get(after.customer_id);
        if (c?.email) emailLowBalance(after, c).catch(() => {});
      }
    }
  } catch {}
}


// ---------- recibos ----------
const fmtBRL = (c) => (c / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const fmtDT = (t) => new Date(t).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "long", timeStyle: "short" });
const escH = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function receiptHtml(id, who) {
  const o = db.prepare(`SELECT o.*, c.name cname, c.email cemail, (SELECT name FROM packs WHERE id=o.pack_id) pack FROM orders o JOIN customers c ON c.id=o.customer_id WHERE o.id=?`).get(id);
  if (!o) return null;
  if (who !== "admin" && who !== o.customer_id) return null;
  const biz = cfg("BUSINESS_NAME") || cfg("SITE_BRAND") || "Haxcode", doc = cfg("BUSINESS_DOC"), contact = cfg("SITE_CONTACT");
  const paid = o.status === "paid";
  const n = "REC-" + String(o.id).padStart(6, "0");
  const how = o.paid_by === "manual" ? "Pix (confirmado manualmente)" : "Pix (Mercado Pago)";
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${n} · ${escH(biz)}</title>
<style>*{box-sizing:border-box}body{margin:0;background:#eceaf3;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#1b1630;padding:24px}
.sheet{max-width:720px;margin:0 auto;background:#fff;border-radius:14px;padding:44px 48px;box-shadow:0 10px 40px #2a1a5233}
.top{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;border-bottom:2px solid #8b5cf6;padding-bottom:22px;margin-bottom:26px}
h1{font-size:26px;margin:0 0 4px}.muted{color:#6b6585;font-size:14px}.n{text-align:right}.n b{font-size:20px;color:#6d3df0}
.stamp{display:inline-block;padding:4px 12px;border-radius:99px;font-weight:700;font-size:13px;margin-top:8px;${paid ? "background:#dcfce7;color:#166534" : "background:#fef3c7;color:#92400e"}}
table{width:100%;border-collapse:collapse;margin:8px 0 22px}td,th{text-align:left;padding:11px 0;border-bottom:1px solid #eee;font-size:15px;vertical-align:top}th{color:#6b6585;font-weight:600;width:38%}
.tot{display:flex;justify-content:space-between;align-items:center;background:#f5f1ff;border-radius:12px;padding:18px 22px;font-size:18px}.tot b{font-size:26px;color:#6d3df0}
.foot{margin-top:28px;font-size:12.5px;color:#6b6585;line-height:1.6}.btns{max-width:720px;margin:0 auto 14px;display:flex;gap:10px;justify-content:flex-end}
button{font:inherit;font-weight:600;background:#8b5cf6;color:#fff;border:0;border-radius:99px;padding:10px 22px;cursor:pointer}
@media print{body{background:#fff;padding:0}.sheet{box-shadow:none;border-radius:0;padding:10px}.btns{display:none}}</style></head><body>
<div class="btns"><button onclick="print()">Imprimir ou salvar em PDF</button></div>
<div class="sheet"><div class="top"><div><h1>${escH(biz)}</h1><div class="muted">${doc ? "CNPJ/CPF: " + escH(doc) + "<br>" : ""}${contact ? escH(contact) : ""}</div></div>
<div class="n"><div class="muted">Recibo</div><b>${n}</b><br><span class="stamp">${paid ? "Pago" : o.status === "canceled" ? "Cancelado" : "Aguardando pagamento"}</span></div></div>
<table><tr><th>Cliente</th><td>${escH(o.cname)}<br><span class="muted">${escH(o.cemail || "")}</span></td></tr>
<tr><th>Produto</th><td>${escH(o.pack || "Pacote de tokens")}<br><span class="muted">${Math.round(o.tokens).toLocaleString("pt-BR")} tokens${o.days ? " · validade de " + o.days + " dias" : " · sem validade"}</span></td></tr>
<tr><th>Pedido</th><td>#${o.id} · ${fmtDT(o.created_at)}</td></tr>
${paid ? `<tr><th>Pago em</th><td>${fmtDT(o.paid_at)}</td></tr><tr><th>Forma de pagamento</th><td>${how}${o.mp_id && o.paid_by !== "manual" ? `<br><span class="muted">Transação ${escH(o.mp_id)}</span>` : ""}</td></tr>` : ""}</table>
<div class="tot"><span>Valor total</span><b>${fmtBRL(o.price_cents)}</b></div>
<div class="foot">Este documento é um comprovante de pagamento e <b>não substitui nota fiscal</b>. Os tokens são um saldo de uso do serviço ${escH(biz)}, consumido conforme o multiplicador de cada modelo informado no site.</div></div></body></html>`;
}

// custo fixo mensal (ex.: plano do provedor): conta 1 mensalidade por mês corrido desde a primeira venda paga
// cupom: percent (value = %) ou fixed (value = R$). Um uso pago por cliente; limite total conta pedidos pagos e pendentes.
function couponCheck(codeRaw, pack, customerId) {
  const code = String(codeRaw || "").trim().toUpperCase();
  if (!code) return { error: "Informe o cupom." };
  const c = db.prepare("SELECT * FROM coupons WHERE code=?").get(code);
  if (!c || !c.active) return { error: "Cupom inválido." };
  if (c.expires_at && c.expires_at < now()) return { error: "Cupom expirado." };
  if (c.pack_id && pack && c.pack_id !== pack.id) return { error: "Este cupom não vale para este pacote." };
  if (c.max_uses > 0 && db.prepare("SELECT COUNT(*) n FROM orders WHERE coupon_id=? AND status IN ('paid','pending')").get(c.id).n >= c.max_uses) return { error: "Cupom esgotado." };
  if (customerId && db.prepare("SELECT 1 FROM orders WHERE coupon_id=? AND customer_id=? AND status='paid'").get(c.id, customerId)) return { error: "Você já usou este cupom." };
  const off = !pack ? 0 : c.kind === "fixed" ? Math.round(c.value * 100) : Math.round(pack.price_cents * c.value / 100);
  const final = pack ? Math.max(100, pack.price_cents - off) : null;
  return { coupon: c, discount: pack ? pack.price_cents - final : 0, final };
}
// ---------- 2FA (TOTP, RFC 6238), auditoria e backup ----------
const B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
const b32enc = (buf) => { let bits = "", o = ""; for (const b of buf) bits += b.toString(2).padStart(8, "0"); for (let i = 0; i < bits.length; i += 5) o += B32[parseInt(bits.slice(i, i + 5).padEnd(5, "0"), 2)]; return o; };
const b32dec = (s) => { let bits = ""; for (const c of s.toUpperCase().replace(/[^A-Z2-7]/g, "")) bits += B32.indexOf(c).toString(2).padStart(5, "0"); const out = []; for (let i = 0; i + 8 <= bits.length; i += 8) out.push(parseInt(bits.slice(i, i + 8), 2)); return Buffer.from(out); };
const totpAt = (secret, step) => { const b = Buffer.alloc(8); b.writeBigUInt64BE(BigInt(step)); const h = crypto.createHmac("sha1", b32dec(secret)).update(b).digest(); const o = h[19] & 15; return String(((h.readUInt32BE(o) & 0x7fffffff) % 1e6)).padStart(6, "0"); };
const totpOk = (secret, code) => { const st = Math.floor(Date.now() / 30000), c = String(code || "").replace(/\s/g, ""); return /^\d{6}$/.test(c) && [-1, 0, 1].some((d) => crypto.timingSafeEqual(Buffer.from(totpAt(secret, st + d)), Buffer.from(c))); };
const rawGet = (n) => { const r = db.prepare("SELECT value FROM settings WHERE name=?").get(n); return r ? decrypt(r.value) : null; };
const rawSet = (n, v) => { if (v == null) db.prepare("DELETE FROM settings WHERE name=?").run(n); else db.prepare("INSERT INTO settings VALUES(?,?) ON CONFLICT(name) DO UPDATE SET value=excluded.value").run(n, encrypt(v)); };
const auditLog = (req, action, detail) => { try { db.prepare("INSERT INTO admin_log(ts,ip,action,detail) VALUES(?,?,?,?)").run(now(), clientIp(req), action, String(detail || "").slice(0, 300)); } catch {} };
function backupTo(file) { try { fs.rmSync(file, { force: true }); } catch {} db.exec("VACUUM INTO '" + file.replace(/'/g, "''") + "'"); }
function dailyBackup() {
  try {
    const dir = path_.join(path_.dirname(path_.resolve(process.env.DB_PATH || "./data.db")), "backups"); fs.mkdirSync(dir, { recursive: true });
    const name = "backup-" + new Date().toISOString().slice(0, 10) + ".db", f = path_.join(dir, name);
    if (!fs.existsSync(f)) backupTo(f);
    const all = fs.readdirSync(dir).filter((x) => /^backup-.*\.db$/.test(x)).sort();
    for (const old of all.slice(0, Math.max(0, all.length - 7))) fs.rmSync(path_.join(dir, old), { force: true });
  } catch (e) { console.error("backup:", e.message); }
}
setTimeout(dailyBackup, 5000).unref(); setInterval(dailyBackup, 6 * 3600e3).unref();
async function notify(text) {
  const tk = cfg("TELEGRAM_BOT_TOKEN"), chat = cfg("TELEGRAM_CHAT_ID");
  if (!tk || !chat) return false;
  try { const r = await fetch("https://api.telegram.org/bot" + tk + "/sendMessage", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ chat_id: chat, text }) }); return r.ok; } catch { return false; }
}
// ---------- e-mail (Resend; sem dependências novas) ----------
const emailFrom = () => cfg("EMAIL_FROM") || (cfg("SITE_BRAND") || "Haxcode") + " <no-reply@" + (cfg("PUBLIC_URL") || "exemplo.com").replace(/^https?:\/\//, "").replace(/\/.*$/, "") + ">";
async function sendEmail(to, subject, htmlBody) {
  if (!to || !validEmail(to)) return false;
  const key = cfg("RESEND_API_KEY");
  if (!key) { console.log("[email] RESEND_API_KEY não configurada — e-mail para", to, "não enviado:", subject); return false; }
  try {
    const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { authorization: "Bearer " + key, "content-type": "application/json" }, body: JSON.stringify({ from: emailFrom(), to, subject, html: htmlBody }) });
    return r.ok;
  } catch (e) { console.error("email:", e.message); return false; }
}
const emailShell = (inner) => `<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;background:#f4f2fa;padding:24px"><div style="max-width:560px;margin:0 auto;background:#fff;border-radius:14px;padding:32px;color:#1b1630"><h1 style="font-size:20px;margin:0 0 12px">${escH(cfg("SITE_BRAND") || "Haxcode")}</h1>${inner}<p style="margin-top:24px;font-size:12.5px;color:#6b6585">Você recebeu este e-mail porque tem uma conta em ${escH(cfg("SITE_BRAND") || "Haxcode")}. Se não esperava, ignore.</p></div></div>`;
const emailBtn = (href, label) => `<p style="margin:20px 0"><a href="${escH(href)}" style="display:inline-block;background:#8b5cf6;color:#fff;text-decoration:none;font-weight:700;padding:12px 24px;border-radius:99px">${escH(label)}</a></p>`;
const emailWelcome = (c) => sendEmail(c.email, "Bem-vindo(a) ao " + (cfg("SITE_BRAND") || "Haxcode"), emailShell(`<h2 style="font-size:18px;margin:0 0 8px">Olá, ${escH(c.name.split(" ")[0])}!</h2><p style="line-height:1.6">Sua conta foi criada. Compre um pacote, copie a chave no painel e aponte o Claude Code para o nosso endereço — o saldo aparece em tempo real.</p>${emailBtn((cfg("PUBLIC_URL") || "") + "/painel", "Ir para o painel")}`));
const emailPurchase = (o, c) => {
  const pk = db.prepare("SELECT name FROM packs WHERE id=?").get(o.pack_id);
  return sendEmail(c.email, "Pedido #" + o.id + " pago — saldo liberado", emailShell(`<h2 style="font-size:18px;margin:0 0 8px">Pagamento confirmado!</h2><p style="line-height:1.6">Seu pedido <b>#${o.id}</b> (${escH(pk?.name || "pacote")} · ${Math.round(o.tokens).toLocaleString("pt-BR")} tokens · ${fmtBRL(o.price_cents)}) foi pago e o saldo já está na sua conta.</p>${emailBtn((cfg("PUBLIC_URL") || "") + "/recibo/" + o.id, "Ver recibo")}<p style="line-height:1.6">Se a chave ainda não apareceu, abra o painel e gere uma nova — o saldo é mantido.</p>`));
};
const emailLowBalance = (k, c) => sendEmail(c.email, "Seu saldo está acabando", emailShell(`<h2 style="font-size:18px;margin:0 0 8px">Saldo baixo</h2><p style="line-height:1.6">Sua chave <b>${escH(k.prefix || "")}…</b> tem ${Math.round(k.balance).toLocaleString("pt-BR")} tokens restantes. Compre mais para não ficar sem acesso no meio do trabalho.</p>${emailBtn((cfg("PUBLIC_URL") || "") + "/painel#buy", "Comprar mais tokens")}`));
const emailReset = (c, link) => sendEmail(c.email, "Redefinir sua senha", emailShell(`<h2 style="font-size:18px;margin:0 0 8px">Redefinir senha</h2><p style="line-height:1.6">Clique no botão para criar uma nova senha. O link vale por 1 hora e só pode ser usado uma vez.</p>${emailBtn(link, "Criar nova senha")}<p style="line-height:1.6;font-size:13px;color:#6b6585">Se não foi você, ignore este e-mail — sua senha continua a mesma.</p>`));
let lastBurst = 0;
function logEvent(k, model, status, ms) {
  try {
    db.prepare("INSERT INTO events(ts,key_id,model,status,ms,kind) VALUES(?,?,?,?,?,?)").run(now(), k.id, model, status, ms, status >= 200 && status < 400 ? "ok" : "error");
    if (!(status >= 200 && status < 400) && (status === 0 || status >= 500 || status === 401 || status === 403)) {
      const n = db.prepare("SELECT COUNT(*) n FROM events WHERE ts>? AND kind='error' AND (status=0 OR status>=500 OR status IN (401,403))").get(now() - 300000).n;
      if (n >= 5 && now() - lastBurst > 900000) { lastBurst = now(); notify("Alerta Haxcode: " + n + " erros do provedor nos últimos 5 minutos (último status " + status + ")."); }
    }
  } catch {}
}
setInterval(() => { try { db.prepare("DELETE FROM events WHERE ts<?").run(now() - 30 * 864e5); } catch {} }, 6 * 3600e3).unref();
function fixedCost() {
  const monthly = Number(cfg("FIXED_COST_BRL")) || 0;
  const first = db.prepare("SELECT MIN(paid_at) v FROM orders WHERE status='paid'").get().v;
  if (!monthly || !first) return { monthly, months: 0, total: 0 };
  const months = Math.max(1, Math.ceil((now() - first) / (30 * 864e5)));
  return { monthly, months, total: monthly * months };
}

async function clientsList() {
  const rate = Number(cfg("USD_BRL")) || 5.5, day = 864e5, start = new Date(); start.setHours(0, 0, 0, 0);
  const t0 = start.getTime(), d7 = t0 - 6 * day;
  const use = new Map(db.prepare(`SELECT k.customer_id cid, COUNT(*) calls, SUM(u.input_tokens+u.output_tokens) real, SUM(u.credits) sold, SUM(u.cost_usd) cost, MAX(u.created_at) last,
      SUM(CASE WHEN u.created_at>=? THEN u.credits ELSE 0 END) today, SUM(CASE WHEN u.created_at>=? THEN u.credits ELSE 0 END) d7,
      SUM(CASE WHEN u.created_at>=? THEN u.cost_usd ELSE 0 END) cost7, COUNT(DISTINCT CASE WHEN u.created_at>=? THEN u.ip END) ips7
      FROM usage u JOIN keys k ON k.id=u.key_id GROUP BY k.customer_id`).all(t0, d7, d7, d7).map((r) => [r.cid, r]));
  const rows = db.prepare(`SELECT c.id,c.name,c.email,c.created_at,c.signup_ip,c.login_ip,c.login_at,c.pass IS NOT NULL has_account,
      COALESCE((SELECT SUM(price_cents) FROM orders o WHERE o.customer_id=c.id AND o.status='paid'),0) spent_cents,
      COALESCE((SELECT SUM(balance) FROM keys k WHERE k.customer_id=c.id AND k.revoked=0),0) balance,
      (SELECT COUNT(*) FROM keys k WHERE k.customer_id=c.id) nkeys,
      (SELECT COUNT(*) FROM keys k WHERE k.customer_id=c.id AND k.revoked=0) active_keys,
      (SELECT last_ip FROM keys k WHERE k.customer_id=c.id AND last_ip IS NOT NULL ORDER BY last_seen DESC LIMIT 1) key_ip
      FROM customers c ORDER BY c.id DESC LIMIT 500`).all();
  const ipOf = (r) => r.key_ip || r.login_ip || r.signup_ip || null;
  await resolveGeo(rows.map(ipOf), 8);
  const clients = rows.map((r) => {
    const u = use.get(r.id) || { calls: 0, real: 0, sold: 0, cost: 0, last: null, today: 0, d7: 0, cost7: 0, ips7: 0 };
    return { id: r.id, name: r.name, email: r.email, created_at: r.created_at, has_account: !!r.has_account, spent_cents: r.spent_cents, balance: r.balance,
      nkeys: r.nkeys, active_keys: r.active_keys, calls: u.calls, real: u.real || 0, sold: u.sold || 0, cost_brl: (u.cost || 0) * rate, cost7_brl: (u.cost7 || 0) * rate,
      today: u.today || 0, d7: u.d7 || 0, last_use: u.last, ips7: u.ips7 || 0, geo: geoOf(ipOf(r)) };
  });
  return clients;
}

// só repassa para o provedor (GhostCLI): não cobra saldo nem registra uso
async function countTokens(req, res) {
  const k = keyFrom(req);
  const bad = checkKey(k);
  if (bad) return apiErr(res, ...bad);
  const raw = await body(req);
  let payload;
  try { payload = JSON.parse(raw.toString()); } catch { return apiErr(res, 400, "invalid_request_error", "JSON inválido."); }
  if (!payload.model) return apiErr(res, 400, "invalid_request_error", "Modelo não informado.");
  const tStart = Date.now();
  const up = await fetch(cfg("ANTHROPIC_BASE_URL").replace(/\/$/, "") + "/v1/messages/count_tokens", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": cfg("ANTHROPIC_API_KEY"),
      "anthropic-version": req.headers["anthropic-version"] || "2023-06-01",
      ...(req.headers["anthropic-beta"] ? { "anthropic-beta": req.headers["anthropic-beta"] } : {}),
    },
    body: raw,
  }).catch(() => null);
  logEvent(k, payload.model, up ? up.status : 0, Date.now() - tStart);
  if (!up) return apiErr(res, 502, "api_error", "Falha ao falar com o provedor.");
  res.writeHead(up.status, { "content-type": up.headers.get("content-type") || "application/json" });
  res.end(Buffer.from(await up.arrayBuffer()));
}

async function gateway(req, res) {
  const k = keyFrom(req);
  const bad = checkKey(k);
  if (bad) return apiErr(res, ...bad);
  const wait = rpmCheck(k.id, k.rpm_limit);
  if (wait) { res.setHeader("retry-after", String(wait)); return apiErr(res, 429, "rate_limit_error", `Muitas requisições por minuto. Tente de novo em ${wait}s.`); }
  const win = windowUsage(k.id, k.win_limit);
  if (win.limit > 0 && win.used >= win.limit) {
    const mins = Math.max(1, Math.ceil(((win.resets_at || Date.now()) - Date.now()) / 60000));
    res.setHeader("retry-after", String(mins * 60));
    return apiErr(res, 429, "rate_limit_error", `Limite da janela de ${win.hours}h atingido. Renova em cerca de ${mins} min.`);
  }
  k.ip = clientIp(req);
  db.prepare("UPDATE keys SET last_ip=?, last_seen=? WHERE id=?").run(k.ip, now(), k.id);
  const raw = await body(req);
  let payload;
  try { payload = JSON.parse(raw.toString()); } catch { return apiErr(res, 400, "invalid_request_error", "JSON inválido."); }
  const m = db.prepare("SELECT * FROM models WHERE id=? AND enabled=1").get(payload.model);
  if (!m) return apiErr(res, 400, "invalid_request_error", `Modelo não disponível: ${payload.model}`);
  // pior caso de saída precisa caber no saldo, para o saldo não ficar negativo
  // teto de resposta configurável no admin: respostas longas são o que mais custa
  const cap = Math.floor(Number(cfg("MAX_OUTPUT_TOKENS")) || 0);
  let capped = false;
  if (cap > 0 && (!payload.max_tokens || payload.max_tokens > cap)) { payload.max_tokens = cap; capped = true; }
  const raw2 = capped ? Buffer.from(JSON.stringify(payload)) : raw;
  if (k.balance < (payload.max_tokens || 0) * multOf(k, m)) return apiErr(res, 402, "billing_error", "Saldo insuficiente para max_tokens solicitado.");

  const tStart = Date.now();
  const up = await fetch(cfg("ANTHROPIC_BASE_URL").replace(/\/$/, "") + "/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": cfg("ANTHROPIC_API_KEY"),
      "anthropic-version": req.headers["anthropic-version"] || "2023-06-01",
      ...(req.headers["anthropic-beta"] ? { "anthropic-beta": req.headers["anthropic-beta"] } : {}),
    },
    body: raw2,
  }).catch(() => null);
  logEvent(k, m.id, up ? up.status : 0, Date.now() - tStart);
  if (!up) return apiErr(res, 502, "api_error", "Falha ao falar com o provedor.");

  const type = up.headers.get("content-type") || "application/json";
  res.writeHead(up.status, { "content-type": type, "x-model-used": m.id, ...(capped ? { "x-max-tokens-applied": String(cap) } : {}) });
  if (!up.ok) return res.end(Buffer.from(await up.arrayBuffer()));

  if (type.includes("text/event-stream")) {
    const usage = {}; let buf = "";
    const dec = new TextDecoder();
    for await (const chunk of up.body) {
      res.write(chunk);
      buf += dec.decode(chunk, { stream: true });
      let i;
      while ((i = buf.indexOf("\n\n")) >= 0) {
        const ev = buf.slice(0, i); buf = buf.slice(i + 2);
        const line = ev.split("\n").find((l) => l.startsWith("data:"));
        if (!line) continue;
        try {
          const d = JSON.parse(line.slice(5));
          if (d.type === "message_start") Object.assign(usage, d.message?.usage);
          if (d.type === "message_delta" && d.usage) Object.assign(usage, d.usage);
        } catch {}
      }
    }
    res.end();
    charge(k, m, usage);
  } else {
    const buf = Buffer.from(await up.arrayBuffer());
    res.end(buf);
    try { charge(k, m, JSON.parse(buf.toString()).usage || {}); } catch {}
  }
}

// ---------- compatível com OpenAI: /v1/chat/completions e /v1/responses ----------
// traduz o pedido para o formato Anthropic, chama o provedor e traduz a resposta de volta
const oaText = (c) => typeof c === "string" ? c : Array.isArray(c) ? c.map((p) => p.type === "text" ? p.text : "").join("") : "";
function oaToAnthropic(p) {
  const system = [], messages = [];
  for (const m of p.messages || []) {
    if (m.role === "system" || m.role === "developer") { if (oaText(m.content)) system.push(oaText(m.content)); continue; }
    if (m.role === "tool") { messages.push({ role: "user", content: [{ type: "tool_result", tool_use_id: m.tool_call_id, content: oaText(m.content) }] }); continue; }
    if (m.role === "assistant") {
      const blocks = [];
      if (m.content) blocks.push({ type: "text", text: oaText(m.content) });
      for (const tc of m.tool_calls || []) blocks.push({ type: "tool_use", id: tc.id, name: tc.function?.name || "", input: JSON.parse(tc.function?.arguments || "{}") });
      if (blocks.length) messages.push({ role: "assistant", content: blocks });
      continue;
    }
    messages.push({ role: "user", content: oaText(m.content) });
  }
  const out = { messages };
  if (system.length) out.system = system.join("\n\n");
  if (p.max_tokens) out.max_tokens = p.max_tokens;
  if (p.temperature != null) out.temperature = p.temperature;
  if (p.top_p != null) out.top_p = p.top_p;
  if (p.stream) out.stream = true;
  if (Array.isArray(p.tools) && p.tools.length) out.tools = p.tools.filter((t) => t.type === "function").map((t) => ({ name: t.function.name, description: t.function.description || "", input_schema: t.function.parameters || { type: "object", properties: {} } }));
  return out;
}
async function oaGateway(req, res, kind) {
  const k = keyFrom(req);
  const bad = checkKey(k);
  if (bad) return apiErr(res, ...bad);
  const wait = rpmCheck(k.id, k.rpm_limit);
  if (wait) { res.setHeader("retry-after", String(wait)); return apiErr(res, 429, "rate_limit_error", `Muitas requisições por minuto. Tente de novo em ${wait}s.`); }
  const win = windowUsage(k.id, k.win_limit);
  if (win.limit > 0 && win.used >= win.limit) {
    const mins = Math.max(1, Math.ceil(((win.resets_at || Date.now()) - Date.now()) / 60000));
    res.setHeader("retry-after", String(mins * 60));
    return apiErr(res, 429, "rate_limit_error", `Limite da janela de ${win.hours}h atingido. Renova em cerca de ${mins} min.`);
  }
  k.ip = clientIp(req);
  db.prepare("UPDATE keys SET last_ip=?, last_seen=? WHERE id=?").run(k.ip, now(), k.id);
  const raw = await body(req);
  let p;
  try { p = JSON.parse(raw.toString()); } catch { return apiErr(res, 400, "invalid_request_error", "JSON inválido."); }
  const m = db.prepare("SELECT * FROM models WHERE id=? AND enabled=1").get(p.model);
  if (!m) return apiErr(res, 400, "invalid_request_error", `Modelo não disponível: ${p.model}`);
  let ap;
  if (kind === "chat") {
    ap = oaToAnthropic(p);
  } else {
    const msgs = [], system = [];
    const input = Array.isArray(p.input) ? p.input : [{ role: "user", content: p.input }];
    for (const mi of input) {
      if (mi.role === "system" || mi.role === "developer") { if (oaText(mi.content)) system.push(oaText(mi.content)); continue; }
      msgs.push({ role: mi.role === "assistant" ? "assistant" : "user", content: oaText(mi.content) });
    }
    ap = { messages: msgs };
    if (p.instructions) ap.system = p.instructions;
    else if (system.length) ap.system = system.join("\n\n");
    if (p.max_output_tokens) ap.max_tokens = p.max_output_tokens;
    if (p.temperature != null) ap.temperature = p.temperature;
    if (p.top_p != null) ap.top_p = p.top_p;
    if (p.stream) ap.stream = true;
  }
  if (!ap.messages.length) return apiErr(res, 400, "invalid_request_error", "Nenhuma mensagem enviada.");
  const cap = Math.floor(Number(cfg("MAX_OUTPUT_TOKENS")) || 0);
  let capped = false;
  if (cap > 0 && (!ap.max_tokens || ap.max_tokens > cap)) { ap.max_tokens = cap; capped = true; }
  if (k.balance < (ap.max_tokens || 0) * multOf(k, m)) return apiErr(res, 402, "billing_error", "Saldo insuficiente para max_tokens solicitado.");
  const tStart = Date.now();
  const up = await fetch(cfg("ANTHROPIC_BASE_URL").replace(/\/$/, "") + "/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": cfg("ANTHROPIC_API_KEY"), "anthropic-version": "2023-06-01" },
    body: JSON.stringify(ap),
  }).catch(() => null);
  logEvent(k, m.id, up ? up.status : 0, Date.now() - tStart);
  if (!up) return apiErr(res, 502, "api_error", "Falha ao falar com o provedor.");
  if (!up.ok) { res.writeHead(up.status, { "content-type": "application/json", "x-model-used": m.id }); return res.end(Buffer.from(await up.arrayBuffer())); }
  const id = "chatcmpl-" + crypto.randomBytes(12).toString("hex");
  const created = Math.floor(Date.now() / 1000);
  const usageOf = (u) => ({ prompt_tokens: (u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0), completion_tokens: u.output_tokens || 0, total_tokens: (u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0) + (u.output_tokens || 0) });
  if (ap.stream) {
    res.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-cache", connection: "keep-alive", "x-model-used": m.id });
    const usage = {}; let buf = ""; const dec = new TextDecoder(); let sentRole = false;
    if (kind === "responses") res.write(`event: response.created\ndata: ${JSON.stringify({ type: "response.created", response: { id: "resp_" + id.slice(9), object: "response", created_at: created, model: m.id, status: "in_progress" } })}\n\n`);
    for await (const chunk of up.body) {
      buf += dec.decode(chunk, { stream: true });
      let i;
      while ((i = buf.indexOf("\n\n")) >= 0) {
        const ev = buf.slice(0, i); buf = buf.slice(i + 2);
        const line = ev.split("\n").find((l) => l.startsWith("data:"));
        if (!line) continue;
        let d; try { d = JSON.parse(line.slice(5)); } catch { continue; }
        if (d.type === "message_start") Object.assign(usage, d.message?.usage);
        if (d.type === "content_block_delta" && d.delta?.type === "text_delta") {
          if (kind === "chat") {
            if (!sentRole) { sentRole = true; res.write(`data: ${JSON.stringify({ id, object: "chat.completion.chunk", created, model: m.id, choices: [{ index: 0, delta: { role: "assistant" }, finish_reason: null }] })}\n\n`); }
            res.write(`data: ${JSON.stringify({ id, object: "chat.completion.chunk", created, model: m.id, choices: [{ index: 0, delta: { content: d.delta.text }, finish_reason: null }] })}\n\n`);
          } else {
            res.write(`event: response.output_text.delta\ndata: ${JSON.stringify({ type: "response.output_text.delta", delta: d.delta.text })}\n\n`);
          }
        }
        if (d.type === "message_delta") {
          if (d.usage) Object.assign(usage, d.usage);
          if (kind === "chat") {
            const fr = d.delta?.stop_reason === "max_tokens" ? "length" : "stop";
            res.write(`data: ${JSON.stringify({ id, object: "chat.completion.chunk", created, model: m.id, choices: [{ index: 0, delta: {}, finish_reason: fr }] })}\n\n`);
          }
        }
      }
    }
    if (kind === "chat") res.write("data: [DONE]\n\n");
    else res.write(`event: response.completed\ndata: ${JSON.stringify({ type: "response.completed", response: { id: "resp_" + id.slice(9), object: "response", created_at: created, model: m.id, status: "completed", usage: usageOf(usage) } })}\n\n`);
    res.end();
    charge(k, m, usage);
  } else {
    const data = await up.json();
    const text = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("");
    const toolCalls = (data.content || []).filter((b) => b.type === "tool_use").map((b) => ({ id: b.id, type: "function", function: { name: b.name, arguments: JSON.stringify(b.input || {}) } }));
    const usage = data.usage || {};
    charge(k, m, usage);
    if (kind === "chat") {
      return json(res, 200, {
        id, object: "chat.completion", created, model: m.id,
        choices: [{ index: 0, message: { role: "assistant", content: text || null, ...(toolCalls.length ? { tool_calls: toolCalls } : {}) }, finish_reason: toolCalls.length ? "tool_calls" : (data.stop_reason === "max_tokens" ? "length" : "stop") }],
        usage: usageOf(usage),
      });
    }
    return json(res, 200, {
      id: "resp_" + id.slice(9), object: "response", created_at: created, model: m.id, status: "completed",
      output: [{ type: "message", id: "msg_" + id.slice(9), role: "assistant", status: "completed", content: [{ type: "output_text", text, annotations: [] }] }],
      usage: usageOf(usage),
    });
  }
}


// ---------- contas, sessões, pedidos ----------
const hashPass = (p) => { const salt = crypto.randomBytes(16); return salt.toString("hex") + ":" + crypto.scryptSync(p, salt, 32).toString("hex"); };
const checkPass = (p, stored) => {
  const [salt, h] = String(stored || "").split(":"); if (!salt || !h) return false;
  const a = crypto.scryptSync(p, Buffer.from(salt, "hex"), 32), b = Buffer.from(h, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};
const attempts = new Map();
const throttled = (ip) => { const a = (attempts.get(ip) || []).filter((t) => t > now() - 15 * 60e3); attempts.set(ip, a); return a.length >= 10; };
const noteAttempt = (ip) => attempts.set(ip, [...(attempts.get(ip) || []), now()]);
const cookie = (req, n) => (req.headers.cookie || "").split(/;\s*/).map((c) => c.split("=")).find(([k]) => k === n)?.[1];
const setSession = (res, cid) => {
  const t = crypto.randomBytes(32).toString("hex");
  db.prepare("INSERT INTO sessions VALUES(?,?,?)").run(sha(t), cid, now() + 30 * 864e5);
  return `sid=${t}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${30 * 86400}${cfg("PUBLIC_URL").startsWith("https") ? "; Secure" : ""}`;
};
const customerOf = (req) => {
  const t = cookie(req, "sid"); if (!t) return null;
  return db.prepare("SELECT c.* FROM sessions s JOIN customers c ON c.id=s.customer_id WHERE s.token=? AND s.expires_at>?").get(sha(t), now()) || null;
};
const newKey = () => "sk-gw-" + crypto.randomBytes(24).toString("hex");
const jsonBody = async (req) => { try { return JSON.parse((await body(req)).toString() || "{}"); } catch { return {}; } };
const validEmail = (e) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e);

function fulfill(orderId, how = "mercadopago") {
  const o = db.prepare("SELECT * FROM orders WHERE id=?").get(orderId);
  if (!o) return false;
  const upd = db.prepare("UPDATE orders SET status='paid', paid_at=?, paid_by=? WHERE id=? AND status IN ('pending')").run(now(), how, orderId);
  if (!upd.changes) return false; // idempotente: webhook repetido não credita duas vezes
  const exp = (base) => (o.days ? Math.max(base || 0, now()) + o.days * 864e5 : base || null);
  const k = db.prepare("SELECT * FROM keys WHERE customer_id=? AND revoked=0 ORDER BY id DESC").get(o.customer_id);
  if (k) {
    // multiplicadores novos só se o saldo anterior estava praticamente zerado
    db.prepare("UPDATE keys SET balance=balance+?, expires_at=?, daily_limit=COALESCE(?,daily_limit), mults=CASE WHEN balance<=1000000 THEN ? ELSE mults END WHERE id=?")
      .run(o.tokens, exp(k.expires_at), o.daily_limit, multsNow(), k.id);
  } else {
    const key = newKey();
    db.prepare("INSERT INTO keys(last4,customer_id,hash,prefix,balance,expires_at,daily_limit,created_at,mults) VALUES(?,?,?,?,?,?,?,?,?)")
      .run(key.slice(-4), o.customer_id, sha(key), key.slice(0, 12), o.tokens, exp(null), o.daily_limit, now(), multsNow());
    db.prepare("UPDATE customers SET key_once=? WHERE id=?").run(key, o.customer_id);
  }
  try { const cu = db.prepare("SELECT name FROM customers WHERE id=?").get(o.customer_id), pk = db.prepare("SELECT name FROM packs WHERE id=?").get(o.pack_id); notify("Venda paga: R$ " + (o.price_cents / 100).toFixed(2).replace(".", ",") + " · " + (pk?.name || "pacote") + " · " + (cu?.name || "cliente") + " (pedido #" + o.id + ")"); } catch {}
  try { const c = db.prepare("SELECT * FROM customers WHERE id=?").get(o.customer_id); if (c?.email) emailPurchase(o, c).catch(() => {}); } catch {}
  return true;
}

async function mpFetch(path, opts = {}) {
  const r = await fetch((process.env.MP_BASE_URL || "https://api.mercadopago.com") + path, { ...opts, headers: { authorization: "Bearer " + MP(), "content-type": "application/json", ...(opts.headers || {}) } });
  return { ok: r.ok, status: r.status, data: await r.json().catch(() => ({})) };
}

// ---------- login com Google (OAuth 2.0, fluxo de código) ----------
const baseUrl = (req) => (cfg("PUBLIC_URL") || (String(req.headers["x-forwarded-proto"] || "http").split(",")[0] + "://" + (req.headers["x-forwarded-host"] || req.headers.host))).replace(/\/$/, "");
async function googleAuth(req, res, path, url) {
  const id = cfg("GOOGLE_CLIENT_ID"), secret = cfg("GOOGLE_CLIENT_SECRET");
  const secure = baseUrl(req).startsWith("https") ? "; Secure" : "";
  const back = (q) => { res.writeHead(302, { location: "/?login=" + q, "set-cookie": "gst=; Max-Age=0; Path=/auth" }); res.end(); };
  if (!id || !secret) return back("erro");
  const redirect = baseUrl(req) + "/auth/google/callback";
  if (path === "/auth/google") {
    const st = crypto.randomBytes(24).toString("hex");
    res.writeHead(302, { location: "https://accounts.google.com/o/oauth2/v2/auth?" + new URLSearchParams({ client_id: id, redirect_uri: redirect, response_type: "code", scope: "openid email profile", state: st, prompt: "select_account" }), "set-cookie": `gst=${st}; HttpOnly; SameSite=Lax; Path=/auth; Max-Age=600${secure}` });
    return res.end();
  }
  const code = url.searchParams.get("code"), st = url.searchParams.get("state");
  if (!code || !st || st !== cookie(req, "gst")) return back("erro");
  try {
    const tr = await fetch(process.env.GOOGLE_TOKEN_URL || "https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ code, client_id: id, client_secret: secret, redirect_uri: redirect, grant_type: "authorization_code" }), signal: AbortSignal.timeout(8000) });
    const tj = await tr.json();
    if (!tr.ok || !tj.id_token) return back("erro");
    // o id_token vem direto do Google por TLS, então basta conferir os campos
    const p = JSON.parse(Buffer.from(tj.id_token.split(".")[1], "base64url").toString());
    const email = String(p.email || "").toLowerCase();
    if (p.aud !== id || !["accounts.google.com", "https://accounts.google.com"].includes(p.iss) || p.exp * 1000 < now() || !p.email_verified || !validEmail(email)) return back("erro");
    let c = db.prepare("SELECT * FROM customers WHERE email=?").get(email);
    if (!c) {
      const name = String(p.name || email.split("@")[0]).trim().slice(0, 80);
      const r = db.prepare("INSERT INTO customers(name,email,created_at,pass,signup_ip,login_ip,login_at) VALUES(?,?,?,?,?,?,?)").run(name, email, now(), hashPass(crypto.randomBytes(24).toString("hex")), clientIp(req), clientIp(req), now());
      c = { id: Number(r.lastInsertRowid) };
    } else db.prepare("UPDATE customers SET login_ip=?, login_at=? WHERE id=?").run(clientIp(req), now(), c.id);
    res.writeHead(302, { location: "/painel", "set-cookie": [setSession(res, c.id), "gst=; Max-Age=0; Path=/auth"] });
    return res.end();
  } catch { return back("erro"); }
}

async function customerApi(req, res, path) {
  const ip = req.socket.remoteAddress;
  if (req.method === "POST" && !(req.headers["content-type"] || "").includes("application/json")) return apiErr(res, 415, "invalid_request_error", "Use JSON.");
  if (path === "/api/c/signup" && req.method === "POST") {
    if (throttled(ip)) return apiErr(res, 429, "rate_limit_error", "Muitas tentativas. Tente em alguns minutos.");
    noteAttempt(ip);
    const d = await jsonBody(req);
    const email = String(d.email || "").trim().toLowerCase(), name = String(d.name || "").trim().slice(0, 80);
    if (!name || !validEmail(email) || String(d.password || "").length < 8) return apiErr(res, 400, "invalid_request_error", "Informe nome, email válido e senha com 8+ caracteres.");
    if (db.prepare("SELECT 1 FROM customers WHERE email=?").get(email)) return apiErr(res, 409, "invalid_request_error", "Email já cadastrado.");
    const phone = String(d.phone || "").replace(/[^\d+]/g, "").slice(0, 16) || null;
    const r = db.prepare("INSERT INTO customers(name,email,created_at,pass,signup_ip,login_ip,login_at,phone) VALUES(?,?,?,?,?,?,?,?)").run(name, email, now(), hashPass(d.password), clientIp(req), clientIp(req), now(), phone);
    emailWelcome({ name, email }).catch(() => {});
    return json(res, 200, { ok: true }, { "set-cookie": setSession(res, r.lastInsertRowid) });
  }
  if (path === "/api/c/login" && req.method === "POST") {
    if (throttled(ip)) return apiErr(res, 429, "rate_limit_error", "Muitas tentativas. Tente em alguns minutos.");
    const d = await jsonBody(req);
    const c = db.prepare("SELECT * FROM customers WHERE email=?").get(String(d.email || "").trim().toLowerCase());
    if (!c || !checkPass(String(d.password || ""), c.pass)) { noteAttempt(ip); return apiErr(res, 401, "authentication_error", "Email ou senha inválidos."); }
    db.prepare("UPDATE customers SET login_ip=?, login_at=? WHERE id=?").run(clientIp(req), now(), c.id);
    return json(res, 200, { ok: true }, { "set-cookie": setSession(res, c.id) });
  }
  if (path === "/api/c/logout" && req.method === "POST") {
    const t = cookie(req, "sid"); if (t) db.prepare("DELETE FROM sessions WHERE token=?").run(sha(t));
    return json(res, 200, { ok: true }, { "set-cookie": "sid=; Max-Age=0; Path=/" });
  }
  if (path === "/api/c/forgot" && req.method === "POST") {
    const d = await jsonBody(req);
    const c = db.prepare("SELECT * FROM customers WHERE email=?").get(String(d.email || "").trim().toLowerCase());
    if (c) {
      const token = crypto.randomBytes(32).toString("hex");
      db.prepare("INSERT INTO password_resets VALUES(?,?,?,0)").run(sha(token), c.id, now() + 3600e3);
      emailReset(c, baseUrl(req) + "/redefinir?token=" + token).catch(() => {});
    }
    return json(res, 200, { ok: true }); // sempre ok: não revela se o email existe
  }
  if (path === "/api/c/reset" && req.method === "POST") {
    const d = await jsonBody(req);
    if (String(d.password || "").length < 8) return apiErr(res, 400, "invalid_request_error", "Senha com 8+ caracteres.");
    const r = db.prepare("SELECT * FROM password_resets WHERE token=? AND used=0 AND expires_at>?").get(sha(String(d.token || "")));
    if (!r) return apiErr(res, 400, "invalid_request_error", "Link inválido ou expirado. Peça um novo.");
    db.prepare("UPDATE customers SET pass=? WHERE id=?").run(hashPass(d.password), r.customer_id);
    db.prepare("UPDATE password_resets SET used=1 WHERE token=?").run(sha(String(d.token || "")));
    db.prepare("DELETE FROM sessions WHERE customer_id=?").run(r.customer_id);
    return json(res, 200, { ok: true });
  }
  const c = customerOf(req);
  if (!c) return apiErr(res, 401, "authentication_error", "Faça login.");
  if (path === "/api/c/me") {
    const k = db.prepare("SELECT * FROM keys WHERE customer_id=? AND revoked=0 ORDER BY id DESC").get(c.id);
    const orders = db.prepare("SELECT id,status,price_cents,tokens,created_at,paid_at,pack_id,(SELECT name FROM packs WHERE id=pack_id) pack,(SELECT once FROM packs WHERE id=pack_id) once FROM orders WHERE customer_id=? ORDER BY id DESC LIMIT 10").all(c.id);
    const keys = db.prepare("SELECT id,name,prefix,last4,balance,expires_at,daily_limit,rpm_limit,win_limit,revoked,created_at,last_seen FROM keys WHERE customer_id=? ORDER BY id DESC").all(c.id);
    return json(res, 200, { name: c.name, email: c.email, key_once: c.key_once, key_prefix: k?.prefix || null, key_last4: k?.last4 || null, keys, orders, mp: !!MP(),
      ...(k ? summary(k) : { models: db.prepare("SELECT id,label,mult FROM models WHERE enabled=1").all(), balance: 0, by_model: [], recent: [] }) });
  }
  if (path === "/api/c/usage") {
    const k = db.prepare("SELECT * FROM keys WHERE customer_id=? AND revoked=0 ORDER BY id DESC").get(c.id);
    if (!k) return json(res, 200, { days: [], logs: [], total_bought: 0 });
    const OFF = 3 * 3600e3; // Brasília (UTC-3)
    const dayKey = (t) => new Date(t - OFF).toISOString().slice(0, 10);
    const days = [];
    for (let i = 6; i >= 0; i--) days.push({ day: dayKey(now() - i * 864e5), real: 0, sold: 0, calls: 0 });
    const rows = db.prepare("SELECT model,input_tokens,output_tokens,credits,created_at FROM usage WHERE key_id=? AND created_at>=?").all(k.id, now() - 8 * 864e5);
    for (const r of rows) { const d = days.find((x) => x.day === dayKey(r.created_at)); if (d) { d.real += r.input_tokens + r.output_tokens; d.sold += r.credits; d.calls++; } }
    const logs = db.prepare("SELECT model,input_tokens,output_tokens,credits,created_at FROM usage WHERE key_id=? AND model IN (SELECT id FROM models WHERE enabled=1) ORDER BY created_at DESC LIMIT 50").all(k.id);
    const bought = db.prepare("SELECT COALESCE(SUM(tokens),0) s FROM orders WHERE customer_id=? AND status='paid'").get(c.id).s;
    const mm = Object.fromEntries(db.prepare("SELECT id,mult FROM models").all().map((m) => [m.id, multOf(k, m)]));
    // breakdown por modelo (tudo o histórico da chave) + custo estimado em R$
    const by_model = db.prepare(`SELECT model, COUNT(*) calls, SUM(input_tokens) input_tokens, SUM(output_tokens) output_tokens,
      SUM(credits) credits, SUM(cost_usd) cost_usd FROM usage WHERE key_id=? GROUP BY model ORDER BY credits DESC`).all(k.id)
      .map((r) => ({ ...r, mult: mm[r.model] ?? 1, cost_brl: (r.cost_usd || 0) * (Number(cfg("USD_BRL")) || 5.5) }));
    // projeção: média de tokens vendidos por dia nos últimos 7 dias (ou desde a criação, se for mais recente)
    const since = Math.max(now() - 7 * 864e5, k.created_at || 0);
    const spanDays = Math.max(1, Math.min(7, (now() - since) / 864e5));
    const used7 = db.prepare("SELECT COALESCE(SUM(credits),0) s FROM usage WHERE key_id=? AND created_at>=?").get(k.id, since).s;
    const avgDaily = used7 / spanDays;
    const projection = { avg_daily: avgDaily, days_left: avgDaily > 0 ? k.balance / avgDaily : null, based_on_days: Math.round(spanDays * 10) / 10 };
    return json(res, 200, { days, logs: logs.map((l) => ({ ...l, mult: mm[l.model] ?? 1 })), total_bought: bought, since: k.created_at, by_model, projection });
  }
  if (path === "/api/c/ack" && req.method === "POST") { db.prepare("UPDATE customers SET key_once=NULL WHERE id=?").run(c.id); return json(res, 200, { ok: true }); }
  if (path === "/api/c/rotate" && req.method === "POST") {
    const k = db.prepare("SELECT * FROM keys WHERE customer_id=? AND revoked=0 ORDER BY id DESC").get(c.id);
    if (!k) return apiErr(res, 400, "invalid_request_error", "Você ainda não tem chave.");
    const key = newKey();
    db.prepare("UPDATE keys SET hash=?, prefix=?, last4=? WHERE id=?").run(sha(key), key.slice(0, 12), key.slice(-4), k.id);
    db.prepare("UPDATE customers SET key_once=? WHERE id=?").run(key, c.id);
    return json(res, 200, { ok: true });
  }
  if (path === "/api/c/keys" && req.method === "POST") {
    if (db.prepare("SELECT 1 FROM keys WHERE customer_id=?").get(c.id)) return apiErr(res, 400, "invalid_request_error", "Você já tem uma chave. Use “Nova chave” para trocar.");
    const d = await jsonBody(req);
    const key = newKey();
    const r = db.prepare("INSERT INTO keys(name,last4,customer_id,hash,prefix,balance,expires_at,daily_limit,rpm_limit,win_limit,created_at,mults) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)")
      .run("Minha chave", key.slice(-4), c.id, sha(key), key.slice(0, 12), 0, null, d.daily_limit ? Math.max(0, Number(d.daily_limit)) : null, d.rpm_limit ? Math.max(0, Math.floor(Number(d.rpm_limit))) : null, d.win_limit ? Math.max(0, Number(d.win_limit)) : null, now(), multsNow());
    db.prepare("UPDATE customers SET key_once=? WHERE id=?").run(key, c.id);
    return json(res, 200, { ok: true, id: Number(r.lastInsertRowid), key });
  }
  const km = path.match(/^\/api\/c\/keys\/(\d+)\/(rotate|revoke|limits)$/);
  if (km && req.method === "POST") {
    const k = db.prepare("SELECT * FROM keys WHERE id=? AND customer_id=?").get(+km[1], c.id);
    if (!k) return apiErr(res, 404, "not_found_error", "Chave não encontrada.");
    if (km[2] === "rotate") {
      const key = newKey();
      db.prepare("UPDATE keys SET hash=?, prefix=?, last4=? WHERE id=?").run(sha(key), key.slice(0, 12), key.slice(-4), k.id);
      db.prepare("UPDATE customers SET key_once=? WHERE id=?").run(key, c.id);
      return json(res, 200, { ok: true, key });
    }
    if (km[2] === "revoke") {
      const d = await jsonBody(req);
      db.prepare("UPDATE keys SET revoked=? WHERE id=?").run(d.revoked ? 1 : 0, k.id);
      return json(res, 200, { ok: true });
    }
    const d = await jsonBody(req);
    const v = (x) => (x === "" || x == null ? null : Math.max(0, Number(x) || 0));
    db.prepare("UPDATE keys SET daily_limit=?, rpm_limit=?, win_limit=? WHERE id=?").run(v(d.daily_limit), v(d.rpm_limit), v(d.win_limit), k.id);
    return json(res, 200, { ok: true });
  }
  if (path === "/api/c/coupon" && req.method === "POST") {
    const d = await jsonBody(req);
    const pack = d.pack_id ? db.prepare("SELECT * FROM packs WHERE id=? AND active=1").get(d.pack_id) : null;
    const ck = couponCheck(d.code, pack, c.id);
    if (ck.error) return apiErr(res, 400, "invalid_request_error", ck.error);
    return json(res, 200, { ok: true, code: ck.coupon.code, kind: ck.coupon.kind, value: ck.coupon.value, pack_id: ck.coupon.pack_id });
  }
  if (path === "/api/c/buy" && req.method === "POST") {
    const d = await jsonBody(req);
    const p = db.prepare("SELECT * FROM packs WHERE id=? AND active=1").get(d.pack_id);
    if (!p) return apiErr(res, 404, "not_found_error", "Pacote não encontrado.");
    if (p.once && db.prepare("SELECT 1 FROM orders WHERE customer_id=? AND pack_id=?").get(c.id, p.id)) return apiErr(res, 400, "invalid_request_error", "Este pacote é de uma compra por cliente e você já usou.");
    let price = p.price_cents, couponId = null, discount = 0;
    if (d.coupon) { const ck = couponCheck(d.coupon, p, c.id); if (ck.error) return apiErr(res, 400, "invalid_request_error", ck.error); price = ck.final; couponId = ck.coupon.id; discount = ck.discount; }
    const r = db.prepare("INSERT INTO orders(customer_id,pack_id,price_cents,tokens,days,daily_limit,created_at,coupon_id,discount_cents) VALUES(?,?,?,?,?,?,?,?,?)")
      .run(c.id, p.id, price, p.tokens, p.days, p.daily_limit, now(), couponId, discount);
    const id = Number(r.lastInsertRowid);
    if (!MP()) return json(res, 200, { id, manual: true });
    const pay = await mpFetch("/v1/payments", {
      method: "POST", headers: { "X-Idempotency-Key": "order-" + id },
      body: JSON.stringify({
        transaction_amount: price / 100, description: `${p.name} - ${p.tokens / 1e6}M tokens`, payment_method_id: "pix",
        payer: { email: c.email }, external_reference: String(id),
        ...(cfg("PUBLIC_URL") ? { notification_url: cfg("PUBLIC_URL") + "/webhooks/mercadopago" } : {}),
      }),
    });
    const td = pay.data?.point_of_interaction?.transaction_data;
    if (!pay.ok || !td) { console.error("mp error", pay.status, JSON.stringify(pay.data).slice(0, 300)); return apiErr(res, 502, "api_error", "Não foi possível gerar o Pix agora."); }
    db.prepare("UPDATE orders SET mp_id=?, pix_code=?, pix_qr=? WHERE id=?").run(String(pay.data.id), td.qr_code, td.qr_code_base64, id);
    return json(res, 200, { id, pix_code: td.qr_code, pix_qr: td.qr_code_base64 });
  }
  const m = path.match(/^\/api\/c\/order\/(\d+)$/);
  if (m) {
    const o = db.prepare("SELECT id,status FROM orders WHERE id=? AND customer_id=?").get(m[1], c.id);
    if (!o) return apiErr(res, 404, "not_found_error", "Pedido não encontrado.");
    return json(res, 200, o);
  }
  return apiErr(res, 404, "not_found_error", "Não encontrado.");
}

async function mpWebhook(req, res) {
  const d = await jsonBody(req);
  const id = d?.data?.id || new URL(req.url, "http://x").searchParams.get("data.id") || new URL(req.url, "http://x").searchParams.get("id");
  res.writeHead(200); res.end("ok");
  if (!id || !MP()) return;
  // nunca confia no corpo: confirma o pagamento direto na API do Mercado Pago
  const p = await mpFetch("/v1/payments/" + encodeURIComponent(id));
  if (!p.ok || p.data.status !== "approved") return;
  const o = db.prepare("SELECT * FROM orders WHERE id=?").get(Number(p.data.external_reference));
  if (!o || String(o.mp_id) !== String(p.data.id)) return;
  if (Math.round(p.data.transaction_amount * 100) < o.price_cents) return;
  fulfill(o.id);
}

function summary(k) {
  const by = db.prepare(`SELECT model, COUNT(*) calls, SUM(input_tokens) input_tokens, SUM(output_tokens) output_tokens,
    SUM(credits) credits FROM usage WHERE key_id=? GROUP BY model`).all(k.id);
  const recent = db.prepare("SELECT model,input_tokens,output_tokens,credits,created_at FROM usage WHERE key_id=? ORDER BY id DESC LIMIT 20").all(k.id);
  const models = db.prepare("SELECT id,label,mult FROM models WHERE enabled=1").all().map((m) => ({ ...m, mult: multOf(k, m) }));
  return { models, balance: k.balance, expires_at: k.expires_at, daily_limit: k.daily_limit, used_today: usedToday(k.id), window: windowUsage(k.id, k.win_limit), revoked: !!k.revoked, by_model: by, recent };
}

const passOk = (p) => { const a = Buffer.from(sha(String(p))), b = Buffer.from(sha(ADMIN_PASSWORD)); return crypto.timingSafeEqual(a, b); };
const adminOk = (req) => {
  if (!ADMIN_PASSWORD) return false;
  const t = cookie(req, "asid"); if (!t) return false;
  return !!db.prepare("SELECT 1 FROM sessions WHERE token=? AND customer_id=-1 AND expires_at>?").get(sha(t), now());
};

async function admin(req, res, path) {
  if (!ADMIN_PASSWORD) return apiErr(res, 503, "api_error", "Defina a variável ADMIN_PASSWORD para usar o admin.");
  if (path === "/admin/login" && req.method === "POST") {
    const ip = req.socket.remoteAddress;
    if (throttled(ip)) return apiErr(res, 429, "rate_limit_error", "Muitas tentativas. Tente em alguns minutos.");
    const d = await jsonBody(req);
    if (!passOk(d.password || "")) { noteAttempt(ip); auditLog(req, "login falhou", "senha incorreta"); return apiErr(res, 401, "authentication_error", "Senha incorreta."); }
    const tsec = rawGet("ADMIN_TOTP_SECRET");
    if (tsec) {
      if (!d.code) return json(res, 401, { type: "error", need_code: true, error: { type: "authentication_error", message: "Informe o código do aplicativo autenticador." } });
      if (!totpOk(tsec, d.code)) { noteAttempt(ip); auditLog(req, "login falhou", "código 2FA incorreto"); return apiErr(res, 401, "authentication_error", "Código incorreto."); }
    }
    auditLog(req, "login", tsec ? "com 2FA" : "");
    const t = crypto.randomBytes(32).toString("hex");
    db.prepare("INSERT INTO sessions VALUES(?,?,?)").run(sha(t), -1, now() + 7 * 864e5);
    return json(res, 200, { ok: true }, { "set-cookie": `asid=${t}; HttpOnly; SameSite=Strict; Path=/admin; Max-Age=${7 * 86400}${cfg("PUBLIC_URL").startsWith("https") ? "; Secure" : ""}` });
  }
  if (path === "/admin/logout" && req.method === "POST") {
    const t = cookie(req, "asid"); if (t) db.prepare("DELETE FROM sessions WHERE token=?").run(sha(t));
    return json(res, 200, { ok: true }, { "set-cookie": "asid=; Max-Age=0; Path=/admin" });
  }
  if (!adminOk(req)) {
    if (path === "/admin" && req.method === "GET") return html(res, adminLoginPage());
    return apiErr(res, 401, "authentication_error", "Login necessário.");
  }
  if (req.method === "POST" && !(req.headers["content-type"] || "").includes("application/json")) return apiErr(res, 415, "invalid_request_error", "Use JSON.");
  if (path === "/admin" && req.method === "GET") return html(res, adminPage());
  { const m = path.match(/^\/admin\/recibo\/(\d+)$/); if (m) { const h = receiptHtml(+m[1], "admin"); if (!h) { res.writeHead(404); return res.end("404"); } return html(res, h); } }
  const data = req.method === "POST" ? await jsonBody(req) : {};
  if (path === "/admin/api/state") {
    const keys = db.prepare(`SELECT k.id,k.prefix,k.balance,k.expires_at,k.daily_limit,k.revoked,k.rpm_limit,k.win_limit,c.name,c.email,
      COALESCE((SELECT SUM(cost_usd) FROM usage u WHERE u.key_id=k.id),0) cost_usd
      FROM keys k JOIN customers c ON c.id=k.customer_id ORDER BY k.id DESC`).all();
    const models = db.prepare("SELECT * FROM models").all();
    const totals = db.prepare("SELECT COALESCE(SUM(cost_usd),0) cost, COUNT(*) calls FROM usage").get();
    const packs = db.prepare("SELECT * FROM packs ORDER BY id").all();
    const orders = db.prepare(`SELECT o.id,o.status,o.price_cents,o.tokens,o.created_at,c.name,c.email,(SELECT name FROM packs WHERE id=o.pack_id) pack
      FROM orders o JOIN customers c ON c.id=o.customer_id ORDER BY o.id DESC LIMIT 50`).all();
    const revenue = db.prepare("SELECT COALESCE(SUM(price_cents),0) v FROM orders WHERE status='paid'").get().v;
    return json(res, 200, { keys, models, totals: { ...totals, revenue_cents: revenue }, packs, orders, mp: !!MP() });
  }
  if (path === "/admin/api/key" && req.method === "POST") {
    const name = String(data.name || "").trim();
    if (!name) return apiErr(res, 400, "invalid_request_error", "Nome obrigatório.");
    const existing = data.email ? db.prepare("SELECT * FROM customers WHERE email=?").get(String(data.email).trim().toLowerCase()) : null;
    if (existing && db.prepare("SELECT 1 FROM keys WHERE customer_id=?").get(existing.id)) return apiErr(res, 400, "invalid_request_error", "Este cliente já tem uma chave. Use + tokens para recarregar.");
    const c = existing || db.prepare("INSERT INTO customers(name,email,created_at) VALUES(?,?,?)").run(name, data.email || "", now());
    const key = "sk-gw-" + crypto.randomBytes(24).toString("hex");
    const days = Number(data.days) || 0;
    db.prepare("INSERT INTO keys(last4,customer_id,hash,prefix,balance,expires_at,daily_limit,created_at,mults) VALUES(?,?,?,?,?,?,?,?,?)")
      .run(key.slice(-4), existing ? existing.id : c.lastInsertRowid, sha(key), key.slice(0, 12), Number(data.credits) || 0, days ? now() + days * 864e5 : null, Number(data.daily_limit) || null, now(), multsNow());
    return json(res, 200, { key });
  }
  if (path === "/admin/api/topup" && req.method === "POST") {
    const days = Number(data.days) || 0;
    db.prepare("UPDATE keys SET balance=balance+?, expires_at=CASE WHEN ?>0 THEN ? ELSE expires_at END, mults=CASE WHEN ? THEN ? ELSE mults END WHERE id=?")
      .run(Number(data.credits) || 0, days, now() + days * 864e5, data.apply_new_mults ? 1 : 0, multsNow(), data.id);
    return json(res, 200, { ok: true });
  }
  if (path === "/admin/api/overview") {
    const day = 864e5, start = new Date(); start.setHours(0, 0, 0, 0);
    const rate = Number(cfg("USD_BRL")) || 5.5;
    const days = [];
    for (let i = 13; i >= 0; i--) {
      const a = start.getTime() - i * day, b = a + day;
      const rev = db.prepare("SELECT COALESCE(SUM(price_cents),0) v FROM orders WHERE status='paid' AND paid_at>=? AND paid_at<?").get(a, b).v / 100;
      const cost = db.prepare("SELECT COALESCE(SUM(cost_usd),0) v FROM usage WHERE created_at>=? AND created_at<?").get(a, b).v * rate;
      days.push({ day: a, revenue: rev, cost });
    }
    const q = (sql, ...a) => db.prepare(sql).get(...a);
    const rev = q("SELECT COALESCE(SUM(price_cents),0) v, COUNT(*) n FROM orders WHERE status='paid'");
    const cost = q("SELECT COALESCE(SUM(cost_usd),0) v, COUNT(*) n FROM usage");
    const month = q("SELECT COALESCE(SUM(price_cents),0) v FROM orders WHERE status='paid' AND paid_at>=?", start.getTime() - 29 * day).v;
    const byModel = db.prepare("SELECT model, COUNT(*) calls, SUM(credits) sold, SUM(input_tokens+output_tokens) real, SUM(cost_usd) cost FROM usage GROUP BY model ORDER BY cost DESC").all();
    // métricas de negócio: MRR (receita dos últimos 30 dias), churn, ticket médio, funil e margem por modelo
    const d30 = start.getTime() - 29 * day;
    const mrr = q("SELECT COALESCE(SUM(price_cents),0) v FROM orders WHERE status='paid' AND paid_at>=?", d30).v / 100;
    const buyers30 = q("SELECT COUNT(DISTINCT customer_id) n FROM orders WHERE status='paid' AND paid_at>=?", d30).n;
    const prevBuyers = q("SELECT COUNT(DISTINCT customer_id) n FROM orders WHERE status='paid' AND paid_at<?", d30).n;
    const churned = q("SELECT COUNT(DISTINCT customer_id) n FROM orders WHERE status='paid' AND paid_at<? AND customer_id NOT IN (SELECT customer_id FROM orders WHERE status='paid' AND paid_at>=?)", d30, d30).n;
    const ticket = rev.n ? rev.v / 100 / rev.n : 0;
    const funnel = {
      visitors: q("SELECT COUNT(*) n FROM visits WHERE ts>=?", d30).n,
      unique_visitors: q("SELECT COUNT(DISTINCT ip) n FROM visits WHERE ts>=? AND ip<>''", d30).n,
      signups: q("SELECT COUNT(*) n FROM customers WHERE created_at>=?", d30).n,
      buyers: buyers30,
    };
    const totalSold = q("SELECT COALESCE(SUM(credits),0) s FROM usage").s || 0;
    const avgPricePerSold = totalSold ? (rev.v / 100) / totalSold : 0;
    const marginByModel = byModel.map((m) => {
      const costBrl = (m.cost || 0) * rate, revEst = (m.sold || 0) * avgPricePerSold;
      return { ...m, cost_brl: costBrl, revenue_est: revEst, margin_pct: revEst > 0 ? (revEst - costBrl) / revEst : null };
    });
    return json(res, 200, {
      rate, days, revenue: rev.v / 100, paid_orders: rev.n, cost_brl: cost.v * rate, cost_usd: cost.v, calls: cost.n, month: month / 100,
      customers: q("SELECT COUNT(*) n FROM customers WHERE pass IS NOT NULL").n, pending: q("SELECT COUNT(*) n FROM orders WHERE status='pending'").n,
      today: (() => { const r = q("SELECT COUNT(*) calls, COALESCE(SUM(credits),0) sold, COALESCE(SUM(cost_usd),0) cost, COUNT(DISTINCT key_id) active FROM usage WHERE created_at>=?", start.getTime()); return { calls: r.calls, sold: r.sold, cost_brl: r.cost * rate, active: r.active }; })(),
      fixed: fixedCost(),
      by_model: byModel, anthropic: !!cfg("ANTHROPIC_API_KEY"), pix: !!MP(),
      metrics: { mrr, active_buyers_30d: buyers30, churn_rate: prevBuyers ? churned / prevBuyers : null, churned, prev_buyers: prevBuyers, ticket, funnel, margin_by_model: marginByModel },
    });
  }
  if (req.method === "POST" && path.startsWith("/admin/api/") && path !== "/admin/api/test") {
    const d = data || {}, det = path === "/admin/api/settings" ? "campos: " + Object.keys(d.values || {}).join(", ") : Object.entries(d).filter(([k]) => !/pass|secret|code|token|key/i.test(k)).map(([k, v]) => k + "=" + String(v).slice(0, 40)).join(" ");
    auditLog(req, path.replace("/admin/api/", ""), det);
  }
  if (path === "/admin/api/audit") return json(res, 200, db.prepare("SELECT * FROM admin_log ORDER BY id DESC LIMIT 200").all());
  if (path === "/admin/api/backup") {
    const f = path_.join(os.tmpdir(), "gw-backup-" + crypto.randomBytes(4).toString("hex") + ".db");
    backupTo(f); const buf = fs.readFileSync(f); fs.rmSync(f, { force: true }); auditLog(req, "backup baixado", "");
    res.writeHead(200, { "content-type": "application/octet-stream", "content-disposition": `attachment; filename="backup-${new Date().toISOString().slice(0, 10)}.db"` }); return res.end(buf);
  }
  if (path === "/admin/api/security") return json(res, 200, { twofa: !!rawGet("ADMIN_TOTP_SECRET"), geo: cfg("GEO_ENABLED") !== "0", backups: (() => { try { return fs.readdirSync(path_.join(path_.dirname(path_.resolve(process.env.DB_PATH || "./data.db")), "backups")).filter((x) => x.startsWith("backup-")).sort().reverse(); } catch { return []; } })() });
  if (path === "/admin/api/2fa/setup" && req.method === "POST") {
    if (rawGet("ADMIN_TOTP_SECRET")) return apiErr(res, 400, "invalid_request_error", "O 2FA já está ativo.");
    const sec = b32enc(crypto.randomBytes(20)); rawSet("ADMIN_TOTP_PENDING", sec);
    return json(res, 200, { secret: sec, uri: "otpauth://totp/" + encodeURIComponent((cfg("SITE_BRAND") || "Haxcode") + " Admin") + "?secret=" + sec + "&issuer=" + encodeURIComponent(cfg("SITE_BRAND") || "Haxcode") });
  }
  if (path === "/admin/api/2fa/enable" && req.method === "POST") {
    const sec = rawGet("ADMIN_TOTP_PENDING");
    if (!sec || !totpOk(sec, data.code)) return apiErr(res, 400, "invalid_request_error", "Código incorreto. Confira o aplicativo e tente de novo.");
    rawSet("ADMIN_TOTP_SECRET", sec); rawSet("ADMIN_TOTP_PENDING", null); return json(res, 200, { ok: true });
  }
  if (path === "/admin/api/2fa/disable" && req.method === "POST") {
    const sec = rawGet("ADMIN_TOTP_SECRET");
    if (!sec || !totpOk(sec, data.code)) return apiErr(res, 400, "invalid_request_error", "Código incorreto.");
    rawSet("ADMIN_TOTP_SECRET", null); return json(res, 200, { ok: true });
  }
  if (path === "/admin/api/settings" && req.method === "GET") {
    const out = {};
    for (const [n, m] of Object.entries(SETTINGS)) {
      const v = cfg(n), fromDb = getDb(n) !== null;
      out[n] = { secret: !!m.secret, set: !!v && (n === "ANTHROPIC_BASE_URL" || n === "USD_BRL" || n === "PUBLIC_URL" ? true : !!v), source: fromDb ? "painel" : process.env[n] ? "variável" : "padrão",
        value: m.secret ? (v ? "••••" + v.slice(-4) : "") : v, configured: m.secret ? !!v : undefined };
    }
    return json(res, 200, out);
  }
  if (path === "/admin/api/settings" && req.method === "POST") {
    for (const [n, v] of Object.entries(data.values || {})) setCfg(n, v);
    return json(res, 200, { ok: true });
  }
  if (path === "/admin/api/test" && req.method === "POST") {
    try {
      if (data.which === "anthropic") {
        const key = cfg("ANTHROPIC_API_KEY"); if (!key) return json(res, 200, { ok: false, msg: "Chave não configurada." });
        const r = await fetch(cfg("ANTHROPIC_BASE_URL").replace(/\/$/, "") + "/v1/models?limit=1", { headers: { "x-api-key": key, "anthropic-version": "2023-06-01" } });
        return json(res, 200, { ok: r.ok, msg: r.ok ? "Conectado à Anthropic." : "Recusada pela Anthropic (HTTP " + r.status + "). Confira a chave." });
      }
      if (data.which === "email") {
        if (!cfg("RESEND_API_KEY")) return json(res, 200, { ok: false, msg: "Chave do Resend não configurada." });
        const ok = await sendEmail(cfg("SITE_CONTACT") || "teste@exemplo.com", "Teste de e-mail · " + (cfg("SITE_BRAND") || "Haxcode"), emailShell("<p style='line-height:1.6'>Este é um teste. Se você recebeu, o envio de e-mails está funcionando.</p>"));
        return json(res, 200, { ok, msg: ok ? "E-mail de teste enviado." : "O Resend recusou. Confira a chave e o domínio do remetente." });
      }
      if (data.which === "telegram") {
        if (!cfg("TELEGRAM_BOT_TOKEN") || !cfg("TELEGRAM_CHAT_ID")) return json(res, 200, { ok: false, msg: "Informe o token do bot e o chat." });
        const ok = await notify("Teste do Haxcode: avisos de venda ativos.");
        return json(res, 200, { ok, msg: ok ? "Mensagem enviada ao Telegram." : "O Telegram recusou. Confira o token e o chat (mande uma mensagem ao bot antes)." });
      }
      if (data.which === "mercadopago") {
        if (!MP()) return json(res, 200, { ok: false, msg: "Token não configurado." });
        const r = await mpFetch("/users/me");
        return json(res, 200, { ok: r.ok, msg: r.ok ? "Conectado ao Mercado Pago" + (r.data.nickname ? " (" + r.data.nickname + ")." : ".") : "Recusado pelo Mercado Pago (HTTP " + r.status + "). Confira o token." });
      }
    } catch { return json(res, 200, { ok: false, msg: "Não foi possível conectar." }); }
    return apiErr(res, 400, "invalid_request_error", "Teste desconhecido.");
  }
  if (path === "/admin/api/sales") {
    const rate = Number(cfg("USD_BRL")) || 5.5, feePct = cfg("PIX_FEE_PCT") === "" ? 0.99 : Number(cfg("PIX_FEE_PCT")) || 0;
    const day = 864e5, start = new Date(); start.setHours(0, 0, 0, 0); const t0 = start.getTime();
    const orders = db.prepare(`SELECT o.id,o.status,o.price_cents,o.tokens,o.created_at,o.paid_at,o.paid_by,o.mp_id,o.note,o.customer_id,c.name,c.email,
      (SELECT name FROM packs WHERE id=o.pack_id) pack FROM orders o JOIN customers c ON c.id=o.customer_id ORDER BY o.id DESC LIMIT 2000`).all();
    const paid = orders.filter((o) => o.status === "paid");
    const sum = (a, f = (o) => o.price_cents) => a.reduce((x, o) => x + f(o), 0) / 100;
    const inRange = (a, from, to = Infinity) => a.filter((o) => o.paid_at >= from && o.paid_at < to);
    const period = (from, to) => { const a = inRange(paid, from, to); return { revenue: sum(a), count: a.length, tokens: sum(a, (o) => o.tokens * 100) }; };
    const cost = (from, to = Infinity) => db.prepare("SELECT COALESCE(SUM(cost_usd),0) v FROM usage WHERE created_at>=? AND created_at<?").get(from, to === Infinity ? 9e15 : to).v * rate;
    const byDay = [];
    for (let i = 29; i >= 0; i--) { const a = t0 - i * day, p = period(a, a + day); byDay.push({ day: a, revenue: p.revenue, count: p.count, cost: cost(a, a + day) }); }
    const group = (key) => { const m = new Map(); paid.forEach((o) => { const k = key(o) || "—"; const r = m.get(k) || { name: k, count: 0, revenue: 0, tokens: 0 }; r.count++; r.revenue += o.price_cents / 100; r.tokens += o.tokens; m.set(k, r); }); return [...m.values()].sort((a, b) => b.revenue - a.revenue); };
    const buyers = new Map(); paid.forEach((o) => { const r = buyers.get(o.customer_id) || { id: o.customer_id, name: o.name, email: o.email, count: 0, revenue: 0, last: 0 }; r.count++; r.revenue += o.price_cents / 100; r.last = Math.max(r.last, o.paid_at); buyers.set(o.customer_id, r); });
    const buyerList = [...buyers.values()];
    const total = sum(paid), costAll = cost(0), fees = total * feePct / 100;
    const hours = Array(24).fill(0); paid.forEach((o) => { hours[new Date(o.paid_at).getHours()] += 1; });
    const pend = orders.filter((o) => o.status === "pending");
    return json(res, 200, {
      rate, fee_pct: feePct, orders,
      today: period(t0, Infinity), yesterday: period(t0 - day, t0), d7: period(t0 - 6 * day, Infinity), d30: period(t0 - 29 * day, Infinity), all: period(0, Infinity),
      ticket: paid.length ? total / paid.length : 0, conversion: orders.length ? paid.length / orders.length : 0,
      pending: { count: pend.length, value: sum(pend) }, canceled: orders.filter((o) => o.status === "canceled").length,
      costs: { anthropic: fixedCost().monthly > 0 ? 0 : costAll, anthropic_est: costAll, fees, fixed: fixedCost(), net: total - (fixedCost().monthly > 0 ? 0 : costAll) - fees - fixedCost().total },
      plan: (() => {
        const fx = fixedCost(), monthRev = period(new Date(new Date().getFullYear(), new Date().getMonth(), 1).getTime(), Infinity).revenue;
        const netMonth = monthRev * (1 - feePct / 100), avgNet = paid.length ? (total / paid.length) * (1 - feePct / 100) : 0;
        const missing = Math.max(0, fx.monthly - netMonth);
        const bal = db.prepare("SELECT COALESCE(SUM(balance),0) v FROM keys WHERE revoked=0").get().v;
        const usedSold = db.prepare("SELECT COALESCE(SUM(credits),0) v FROM usage").get().v;
        const soldTok = paid.reduce((a, o) => a + o.tokens, 0);
        const ms = db.prepare("SELECT mult FROM models WHERE enabled=1").all().map((m) => m.mult), mmin = Math.min(...ms, Infinity), mmax = Math.max(...ms, 0);
        const packs = db.prepare("SELECT name,tokens,price_cents FROM packs WHERE active=1 ORDER BY price_cents").all().map((p) => {
          const perM = p.price_cents / 100 / (p.tokens / 1e6);
          return { name: p.name, price: p.price_cents / 100, tokens: p.tokens, per_m: perM, real_min: ms.length ? perM * mmin : null, real_max: ms.length ? perM * mmax : null, net: p.price_cents / 100 * (1 - feePct / 100) };
        });
        return { net_month: netMonth, missing, orders_to_break_even: avgNet > 0 && missing > 0 ? Math.ceil(missing / avgNet) : 0, avg_net: avgNet,
          unused_tokens: bal, unused_value: soldTok ? bal * (total / soldTok) : 0, used_sold: usedSold, sold_tokens: soldTok, mult_min: ms.length ? mmin : null, mult_max: ms.length ? mmax : null, packs };
      })(),
      month_cal: (() => { const d = new Date(); d.setDate(1); d.setHours(0, 0, 0, 0); return period(d.getTime(), Infinity); })(),
      by_day: byDay, by_pack: group((o) => o.pack), by_method: group((o) => (o.paid_by === "manual" ? "Manual" : "Pix automático")),
      buyers: { total: buyerList.length, repeat: buyerList.filter((b) => b.count > 1).length, top: buyerList.sort((a, b) => b.revenue - a.revenue).slice(0, 8) },
      hours,
    });
  }
  if (path === "/admin/api/coupons") {
    const rows = db.prepare(`SELECT c.*, (SELECT name FROM packs WHERE id=c.pack_id) pack,
      (SELECT COUNT(*) FROM orders o WHERE o.coupon_id=c.id AND o.status='paid') paid,
      (SELECT COUNT(*) FROM orders o WHERE o.coupon_id=c.id AND o.status='pending') pending,
      (SELECT COALESCE(SUM(price_cents),0) FROM orders o WHERE o.coupon_id=c.id AND o.status='paid') revenue_cents,
      (SELECT COALESCE(SUM(discount_cents),0) FROM orders o WHERE o.coupon_id=c.id AND o.status='paid') discount_cents
      FROM coupons c ORDER BY c.id DESC`).all();
    return json(res, 200, { coupons: rows.map((r) => ({ ...r, commission_cents: Math.round(r.revenue_cents * (r.commission_pct || 0) / 100) })), packs: db.prepare("SELECT id,name FROM packs").all() });
  }
  if (path === "/admin/api/coupon" && req.method === "POST") {
    if (data.delete) { db.prepare("DELETE FROM coupons WHERE id=?").run(+data.id); return json(res, 200, { ok: true }); }
    const code = String(data.code || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 24);
    if (!code) return apiErr(res, 400, "invalid_request_error", "Informe o código do cupom.");
    const kind = data.kind === "fixed" ? "fixed" : "percent", value = Number(data.value);
    if (!(value > 0) || (kind === "percent" && value > 95)) return apiErr(res, 400, "invalid_request_error", "Valor inválido (percentual de 1 a 95, ou valor em R$).");
    const exp = data.expires ? new Date(data.expires + "T23:59:59").getTime() : null;
    const f = [code, kind, value, Math.max(0, Math.floor(Number(data.max_uses) || 0)), exp, data.pack_id ? +data.pack_id : null, String(data.owner || "").slice(0, 60) || null, Math.max(0, Math.min(100, Number(data.commission_pct) || 0)), data.active === false ? 0 : 1];
    if (data.id) db.prepare("UPDATE coupons SET code=?,kind=?,value=?,max_uses=?,expires_at=?,pack_id=?,owner=?,commission_pct=?,active=? WHERE id=?").run(...f, +data.id);
    else { try { db.prepare("INSERT INTO coupons(code,kind,value,max_uses,expires_at,pack_id,owner,commission_pct,active,created_at) VALUES(?,?,?,?,?,?,?,?,?,?)").run(...f, now()); } catch { return apiErr(res, 409, "invalid_request_error", "Já existe um cupom com esse código."); } }
    return json(res, 200, { ok: true });
  }
  if (path === "/admin/api/health") {
    const since = now() - 864e5, ev = db.prepare("SELECT ts,status,ms,kind FROM events WHERE ts>? ORDER BY ts").all(since);
    const ok = ev.filter((e) => e.kind === "ok"), errs = ev.filter((e) => e.kind !== "ok");
    const ms = ok.map((e) => e.ms).sort((a, b) => a - b), pct = (p) => ms.length ? ms[Math.min(ms.length - 1, Math.floor(ms.length * p))] : null;
    const by = {}; for (const e of errs) by[e.status] = (by[e.status] || 0) + 1;
    const hours = Array.from({ length: 24 }, (_, i) => ({ h: new Date(now() - (23 - i) * 36e5).getHours(), n: 0, err: 0 }));
    for (const e of ev) { const i = 23 - Math.floor((now() - e.ts) / 36e5); if (i >= 0 && i < 24) { hours[i].n++; if (e.kind !== "ok") hours[i].err++; } }
    const last = db.prepare("SELECT ts,status,model FROM events WHERE kind='error' ORDER BY id DESC LIMIT 1").get() || null;
    return json(res, 200, { total: ev.length, ok: ok.length, errors: errs.length, rate: ev.length ? errs.length / ev.length : 0, by_status: by, p50: pct(0.5), p95: pct(0.95), last_error: last, hours });
  }
  if (path === "/admin/api/order/refund" && req.method === "POST") {
    const o = db.prepare("SELECT * FROM orders WHERE id=?").get(+data.id);
    if (!o || o.status !== "paid") return apiErr(res, 400, "invalid_request_error", "Só pedidos pagos podem ser reembolsados.");
    db.prepare("UPDATE orders SET status='refunded', note=? WHERE id=?").run(((o.note ? o.note + " · " : "") + "Reembolsado em " + new Date().toLocaleDateString("pt-BR")).slice(0, 200), o.id);
    let removed = 0;
    if (data.remove_tokens) { const k = db.prepare("SELECT * FROM keys WHERE customer_id=? AND revoked=0 ORDER BY id DESC").get(o.customer_id); if (k) { removed = Math.min(k.balance, o.tokens); db.prepare("UPDATE keys SET balance=balance-? WHERE id=?").run(removed, k.id); } }
    return json(res, 200, { ok: true, removed });
  }
  if (path === "/admin/api/keylimits" && req.method === "POST") {
    const v = (x) => (x === "" || x == null ? null : Math.max(0, Number(x) || 0));
    db.prepare("UPDATE keys SET rpm_limit=?, win_limit=? WHERE id=?").run(v(data.rpm), v(data.win_limit), +data.id);
    return json(res, 200, { ok: true });
  }
  if (path === "/admin/api/customer/reset" && req.method === "POST") {
    const c = db.prepare("SELECT id FROM customers WHERE id=?").get(+data.id);
    if (!c) return apiErr(res, 404, "invalid_request_error", "Cliente não encontrado.");
    const pw = crypto.randomBytes(9).toString("base64url").slice(0, 12);
    db.prepare("UPDATE customers SET pass=? WHERE id=?").run(hashPass(pw), c.id);
    db.prepare("DELETE FROM sessions WHERE customer_id=?").run(c.id);
    const cust = db.prepare("SELECT * FROM customers WHERE id=?").get(c.id);
    if (cust?.email) sendEmail(cust.email, "Sua nova senha temporária", emailShell(`<p style="line-height:1.6">Sua senha foi redefinida pelo suporte. Use esta senha temporária para entrar e troque depois:</p><p style="font-size:20px;font-weight:700">${escH(pw)}</p>`)).catch(() => {});
    return json(res, 200, { ok: true, password: pw });
  }
  if (path === "/admin/api/retention") {
    const t = now();
    const cust = db.prepare("SELECT c.id,c.name,c.email,c.phone,c.login_at FROM customers c").all();
    const low = [];
    for (const c of cust) {
      const bought = db.prepare("SELECT COALESCE(SUM(tokens),0) s, MAX(paid_at) last FROM orders WHERE customer_id=? AND status='paid'").get(c.id);
      if (!bought.s) continue;
      const bal = db.prepare("SELECT COALESCE(SUM(balance),0) b, MAX(last_seen) seen FROM keys WHERE customer_id=? AND revoked=0").get(c.id);
      const pct = bal.b / bought.s;
      if (bal.b < 5e6 || pct < 0.1) low.push({ id: c.id, name: c.name, email: c.email, phone: c.phone, balance: bal.b, bought: bought.s, pct, last_seen: bal.seen, last_paid: bought.last });
    }
    low.sort((a, b) => a.pct - b.pct);
    const pending = db.prepare(`SELECT o.id,o.price_cents,o.created_at,c.name,c.email,c.phone,(SELECT name FROM packs WHERE id=o.pack_id) pack FROM orders o JOIN customers c ON c.id=o.customer_id
      WHERE o.status='pending' AND o.created_at<? ORDER BY o.id DESC LIMIT 50`).all(t - 15 * 60e3);
    const gaps = [];
    for (const c of cust) { const a = db.prepare("SELECT paid_at FROM orders WHERE customer_id=? AND status='paid' ORDER BY paid_at LIMIT 2").all(c.id); if (a.length === 2) gaps.push((a[1].paid_at - a[0].paid_at) / 864e5); }
    const buyers = db.prepare("SELECT COUNT(DISTINCT customer_id) n FROM orders WHERE status='paid'").get().n;
    return json(res, 200, { low, pending, repeat_buyers: gaps.length, buyers, avg_days_to_second: gaps.length ? gaps.reduce((a, b) => a + b, 0) / gaps.length : null, business: cfg("BUSINESS_NAME") || cfg("SITE_BRAND") || "Haxcode" });
  }
  if (path === "/admin/api/clients") return json(res, 200, await clientsList());
  if (path === "/admin/api/client" && req.method === "POST") {
    const id = +data.id;
    const c = db.prepare("SELECT id,name,email,created_at,signup_ip,login_ip,login_at FROM customers WHERE id=?").get(id);
    if (!c) return apiErr(res, 404, "invalid_request_error", "Cliente não encontrado.");
    const rate = Number(cfg("USD_BRL")) || 5.5, day = 864e5, start = new Date(); start.setHours(0, 0, 0, 0);
    const keys = db.prepare("SELECT id,prefix,last4,balance,expires_at,daily_limit,revoked,last_ip,last_seen,created_at FROM keys WHERE customer_id=? ORDER BY id DESC").all(id);
    const days = [];
    for (let i = 13; i >= 0; i--) {
      const a = start.getTime() - i * day;
      const r = db.prepare("SELECT COALESCE(SUM(u.credits),0) sold, COALESCE(SUM(u.cost_usd),0) cost, COUNT(*) calls FROM usage u JOIN keys k ON k.id=u.key_id WHERE k.customer_id=? AND u.created_at>=? AND u.created_at<?").get(id, a, a + day);
      days.push({ day: a, sold: r.sold, cost: r.cost * rate, calls: r.calls });
    }
    const byModel = db.prepare("SELECT u.model, COUNT(*) calls, SUM(u.input_tokens+u.output_tokens) real, SUM(u.credits) sold, SUM(u.cost_usd) cost FROM usage u JOIN keys k ON k.id=u.key_id WHERE k.customer_id=? GROUP BY u.model ORDER BY sold DESC").all(id);
    const logs = db.prepare("SELECT u.created_at, u.model, u.input_tokens, u.output_tokens, u.credits, u.ip FROM usage u JOIN keys k ON k.id=u.key_id WHERE k.customer_id=? ORDER BY u.created_at DESC LIMIT 40").all(id);
    const ips = db.prepare("SELECT u.ip, COUNT(*) calls, MAX(u.created_at) last FROM usage u JOIN keys k ON k.id=u.key_id WHERE k.customer_id=? AND u.ip IS NOT NULL GROUP BY u.ip ORDER BY last DESC LIMIT 10").all(id);
    const orders = db.prepare("SELECT o.id,o.status,o.price_cents,o.tokens,o.created_at,o.paid_at,(SELECT name FROM packs WHERE id=o.pack_id) pack FROM orders o WHERE o.customer_id=? ORDER BY o.id DESC LIMIT 20").all(id);
    await resolveGeo([c.signup_ip, c.login_ip, ...keys.map((k) => k.last_ip), ...ips.map((i) => i.ip), ...logs.map((l) => l.ip)], 10);
    const withGeo = (ip) => geoOf(ip);
    return json(res, 200, {
      customer: { ...c, signup_geo: withGeo(c.signup_ip), login_geo: withGeo(c.login_ip) },
      keys: keys.map((k) => ({ ...k, geo: withGeo(k.last_ip) })),
      days, by_model: byModel, rate,
      logs: logs.map((l) => ({ ...l, geo: withGeo(l.ip) })),
      ips: ips.map((i) => ({ ...i, geo: withGeo(i.ip) })), orders,
    });
  }
  if (path === "/admin/api/customers") {
    return json(res, 200, db.prepare(`SELECT c.id,c.name,c.email,c.created_at,
      COALESCE((SELECT SUM(price_cents) FROM orders o WHERE o.customer_id=c.id AND o.status='paid'),0) spent_cents,
      COALESCE((SELECT SUM(balance) FROM keys k WHERE k.customer_id=c.id AND k.revoked=0),0) balance
      FROM customers c WHERE c.pass IS NOT NULL ORDER BY c.id DESC LIMIT 200`).all());
  }
  if (path === "/admin/api/pack" && req.method === "POST") {
    const a = [data.name, +data.tokens, Math.round(+data.price_cents), Math.round(+data.days) || 0, +data.daily_limit || null, data.active ? 1 : 0, String(data.tag || "").slice(0, 60), +data.once ? 1 : 0, +data.featured ? 1 : 0];
    if (data.id) db.prepare("UPDATE packs SET name=?,tokens=?,price_cents=?,days=?,daily_limit=?,active=?,tag=?,once=?,featured=? WHERE id=?").run(...a, data.id);
    else db.prepare("INSERT INTO packs(name,tokens,price_cents,days,daily_limit,active,tag,once,featured) VALUES(?,?,?,?,?,?,?,?,?)").run(...a);
    return json(res, 200, { ok: true });
  }
  if (path === "/admin/api/order/paid" && req.method === "POST") return json(res, 200, { ok: fulfill(Number(data.id), "manual") });
  if (path === "/admin/api/order/cancel" && req.method === "POST") return json(res, 200, { ok: db.prepare("UPDATE orders SET status='canceled' WHERE id=? AND status='pending'").run(Number(data.id)).changes > 0 });
  if (path === "/admin/api/order/note" && req.method === "POST") { db.prepare("UPDATE orders SET note=? WHERE id=?").run(String(data.note || "").slice(0, 300), Number(data.id)); return json(res, 200, { ok: true }); }
  if (path === "/admin/api/revoke" && req.method === "POST") {
    db.prepare("UPDATE keys SET revoked=? WHERE id=?").run(data.revoked ? 1 : 0, data.id);
    return json(res, 200, { ok: true });
  }
  if (path === "/admin/api/model" && req.method === "POST") {
    db.prepare("INSERT INTO models(id,label,mult,cost_in,cost_out,cost_cr,enabled) VALUES(?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET label=excluded.label,mult=excluded.mult,cost_in=excluded.cost_in,cost_out=excluded.cost_out,cost_cr=excluded.cost_cr,enabled=excluded.enabled")
      .run(data.id, data.label || data.id, +data.mult, +data.cost_in, +data.cost_out, +data.cost_cr, data.enabled ? 1 : 0);
    return json(res, 200, { ok: true });
  }
  return apiErr(res, 404, "not_found_error", "Não encontrado.");
}

function statusData() {
  const nowMs = now();
  const win = (h) => db.prepare("SELECT COUNT(*) n, SUM(CASE WHEN kind='ok' THEN 1 ELSE 0 END) ok, AVG(ms) avg_ms FROM events WHERE ts>=?").get(nowMs - h * 3600e3);
  const ms24 = db.prepare("SELECT ms FROM events WHERE kind='ok' AND ts>=? ORDER BY ms").all(nowMs - 864e5).map((r) => r.ms);
  const pct = (p) => ms24.length ? ms24[Math.min(ms24.length - 1, Math.floor(ms24.length * p))] : null;
  const last = db.prepare("SELECT ts,status,model FROM events ORDER BY id DESC LIMIT 1").get() || null;
  const lastErr = db.prepare("SELECT ts,status,model FROM events WHERE kind='error' ORDER BY id DESC LIMIT 1").get() || null;
  const hours = Array.from({ length: 24 }, (_, i) => ({ h: new Date(nowMs - (23 - i) * 36e5).getHours(), n: 0, err: 0 }));
  for (const e of db.prepare("SELECT ts,kind FROM events WHERE ts>=?").all(nowMs - 864e5)) {
    const i = 23 - Math.floor((nowMs - e.ts) / 36e5);
    if (i >= 0 && i < 24) { hours[i].n++; if (e.kind !== "ok") hours[i].err++; }
  }
  const w24 = win(24), w7 = win(24 * 7);
  const uptime = (w) => w.n ? w.ok / w.n : null;
  return {
    status: uptime(24) == null ? "unknown" : uptime(24) >= 0.99 ? "operational" : uptime(24) >= 0.95 ? "degraded" : "outage",
    uptime_24h: uptime(24), uptime_7d: uptime(24 * 7), calls_24h: w24.n, calls_7d: w7.n,
    p50: pct(0.5), p95: pct(0.95), avg_ms: w24.avg_ms ? Math.round(w24.avg_ms) : null,
    last_call: last, last_error: lastErr, hours, provider: cfg("ANTHROPIC_BASE_URL") || "https://api.anthropic.com",
  };
}

http.createServer(async (req, res) => {
  try {
    const path = new URL(req.url, "http://x").pathname;
    if (path === "/v1/models" && req.method === "GET") {
      const bad = checkKey(keyFrom(req)); if (bad) return apiErr(res, ...bad);
      const data = db.prepare("SELECT id,label FROM models WHERE enabled=1").all().map((m) => ({ type: "model", id: m.id, display_name: m.label, created_at: "2025-01-01T00:00:00Z" }));
      return json(res, 200, { data, has_more: false, first_id: data[0]?.id ?? null, last_id: data.at(-1)?.id ?? null });
    }
    if (path === "/v1/messages/count_tokens" && req.method === "POST") return await countTokens(req, res);
    if (path === "/v1/messages" && req.method === "POST") return await gateway(req, res);
    if (path === "/v1/chat/completions" && req.method === "POST") return await oaGateway(req, res, "chat");
    if (path === "/v1/responses" && req.method === "POST") return await oaGateway(req, res, "responses");
    if (path.startsWith("/api/c/")) return await customerApi(req, res, path);
    if (path === "/webhooks/mercadopago" && req.method === "POST") return await mpWebhook(req, res);
    if (path === "/api/packs") return json(res, 200, db.prepare("SELECT id,name,tokens,price_cents,days,tag,once,featured FROM packs WHERE active=1 ORDER BY once DESC, price_cents").all());
    if (path === "/auth/google" || path === "/auth/google/callback") return await googleAuth(req, res, path, new URL(req.url, "http://x"));
    if (path === "/api/site") return json(res, 200, { brand: cfg("SITE_BRAND") || "Haxcode", headline: cfg("SITE_HEADLINE") || "Tokens de Claude direto no seu Claude Code", sub: cfg("SITE_SUB") || "Compre um pacote, receba a sua chave em minutos e use Opus e Fable com saldo que você acompanha em tempo real.", contact: cfg("SITE_CONTACT"), pix: !!MP(), google: !!(cfg("GOOGLE_CLIENT_ID") && cfg("GOOGLE_CLIENT_SECRET")) });
    if (path === "/painel") return html(res, painelPage());
    { const m = path.match(/^\/recibo\/(\d+)$/); if (m) { const c = customerOf(req); const h = c && receiptHtml(+m[1], c.id); if (!h) { res.writeHead(c ? 404 : 302, c ? {} : { location: "/painel" }); return res.end(c ? "404" : ""); } return html(res, h); } }
    if (path === "/api/me") {
      const k = keyFrom(req);
      return k ? json(res, 200, summary(k)) : apiErr(res, 401, "authentication_error", "Chave inválida.");
    }
    if (path.startsWith("/admin")) return await admin(req, res, path);
    if (path === "/api/models") return json(res, 200, db.prepare("SELECT id,label,mult FROM models WHERE enabled=1").all());
    if (path === "/privacidade") return html(res, privacyPage(cfg("SITE_BRAND") || "Haxcode", cfg("PRIVACY_TEXT"), cfg("SITE_CONTACT")));
    if (path === "/api/status") return json(res, 200, statusData());
    if (path === "/status") return html(res, statusPage(statusData()));
    if (path === "/redefinir") return html(res, resetPage());
    if (path === "/") {
      try { db.prepare("INSERT INTO visits VALUES(?,?)").run(now(), clientIp(req)); if (Math.random() < 0.02) db.prepare("DELETE FROM visits WHERE ts<?").run(now() - 35 * 864e5); } catch {}
      return html(res, landingPage({ brand: cfg("SITE_BRAND") || "Haxcode", headline: cfg("SITE_HEADLINE") || "Tokens de Claude direto no seu Claude Code", sub: cfg("SITE_SUB") || "Compre um pacote, receba a sua chave em minutos e use Opus e Fable com saldo que você acompanha em tempo real.", url: cfg("PUBLIC_URL") || "" }));
    }
    res.writeHead(404); res.end("404");
  } catch (e) {
    console.error(e);
    if (!res.headersSent) apiErr(res, 500, "api_error", "Erro interno.");
    else res.end();
  }
}).listen(PORT, "0.0.0.0", () => console.log("gateway on :" + PORT, ADMIN_PASSWORD ? "" : "(ADMIN_PASSWORD ausente)", cfg("ANTHROPIC_API_KEY") ? "" : "(Anthropic não conectada: configure em /admin)"));
