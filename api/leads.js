import { timingSafeEqual } from "node:crypto";
import { validate } from "../brief.js";

const same = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export default async function handler(req, res) {
  const { SUPABASE_URL: url, SUPABASE_KEY: key, ADMIN_PASSWORD: pass } = process.env;
  if (!url || !key) return res.status(500).json({ error: "Database is not configured." });
  const headers = { apikey: key, "Content-Type": "application/json" };
  if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`;
  const table = `${url}/rest/v1/leads`;

  if (req.method === "POST") {
    if (req.body?.website) return res.status(200).json({ ok: true }); // spam trap
    const { lead, errors } = validate(req.body);
    if (errors.length) return res.status(400).json({ error: errors.join(" ") });
    const brief = String(req.body.brief ?? "").slice(0, 5000);
    const r = await fetch(table, { method: "POST", headers, body: JSON.stringify({ ...lead, brief }) });
        return r.ok ? res.status(201).json({ ok: true }) : res.status(502).json({ error: "DEBUG " + r.status + " " + (await r.text()) });
  }
  if (req.method === "GET") {
    if (!pass || !same(Buffer.from(String(req.headers["x-admin-password"] ?? "")).toString("base64"), Buffer.from(pass).toString("base64")))
      return res.status(401).json({ error: "Wrong password." });
    const r = await fetch(`${table}?select=*&order=created_at.desc&limit=100`, { headers });
    return r.ok ? res.status(200).json(await r.json()) : res.status(502).json({ error: "Could not load." });
  }
  return res.status(405).json({ error: "Method not allowed." });
}
