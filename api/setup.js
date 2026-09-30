const { sql, auth } = require('./_lib');
const vendors = require('../data/vendors.json');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  if (!auth(req, res)) return;
  const q = sql();
  try {
    await q`CREATE TABLE IF NOT EXISTS vendors(id int PRIMARY KEY,state text,district text,pin text,name text,phone text,email text,address text)`;
    await q`CREATE TABLE IF NOT EXISTS visits(vendor_id int PRIMARY KEY REFERENCES vendors(id),status text NOT NULL DEFAULT 'Not Visited',visit_date date,notes text,updated_at timestamptz DEFAULT now())`;
    const c = await q`SELECT count(*)::int AS n FROM vendors`;
    if (c[0].n > 0) return res.json({ ok: true, already: true });
    for (let i = 0; i < vendors.length; i += 500) {
      const s = vendors.slice(i, i + 500), col = k => s.map(r => r[k]);
      await q`INSERT INTO vendors SELECT * FROM unnest(${col(0)}::int[],${col(1)}::text[],${col(2)}::text[],${col(3)}::text[],${col(4)}::text[],${col(5)}::text[],${col(6)}::text[],${col(7)}::text[])`;
    }
    res.json({ ok: true, count: vendors.length });
  } catch (e) { res.status(500).json({ error: e.message }); }
};
