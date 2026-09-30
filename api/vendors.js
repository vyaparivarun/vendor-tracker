const { sql, auth } = require('./_lib');
module.exports = async (req, res) => {
  if (!auth(req, res)) return;
  const q = sql();
  try {
    const v = await q`SELECT id,state,district,pin,name,phone,email,address FROM vendors ORDER BY id`;
    if (!v.length) return res.json({ setup: true });
    const t = await q`SELECT vendor_id,status,visit_date::text AS dt,notes FROM visits`;
    res.json({
      v: v.map(r => [r.id, r.state, r.district, r.pin, r.name, r.phone, r.email, r.address]),
      t: t.map(r => [r.vendor_id, r.status, r.dt, r.notes]),
    });
  } catch (e) {
    if (/does not exist/.test(e.message)) return res.json({ setup: true });
    res.status(500).json({ error: e.message });
  }
};
