const { neon } = require('@neondatabase/serverless');
const crypto = require('crypto');
exports.sql = () => neon(process.env.DATABASE_URL);
const h = s => crypto.createHash('sha256').update(String(s)).digest();
exports.auth = (req, res) => {
  const given = req.headers['x-access-code'] || '';
  const real = process.env.ACCESS_CODE || '';
  if (!real || !crypto.timingSafeEqual(h(given), h(real))) {
    res.status(401).json({ error: 'bad_code' });
    return false;
  }
  return true;
};
exports.STATUSES = ['Not Visited','Scheduled','Visited','Callback','Not Interested','Not Reachable'];
