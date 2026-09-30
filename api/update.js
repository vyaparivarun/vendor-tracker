const { sql, auth, STATUSES } = require('./_lib');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  if (!auth(req, res)) return;
  const { id, status, dt, notes } = req.body || {};
  if (!Number.isInteger(id) || !STATUSES.includes(status)) return res.status(400).json({ error: 'bad_input' });
  try {
    await sql()`INSERT INTO visits(vendor_id,status,visit_date,notes,updated_at)
      VALUES(${id},${status},${dt || null}::date,${String(notes || '').slice(0, 2000)},now())
      ON CONFLICT (vendor_id) DO UPDATE SET status=EXCLUDED.status, visit_date=EXCLUDED.visit_date,
      notes=EXCLUDED.notes, updated_at=now()`;
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
};
