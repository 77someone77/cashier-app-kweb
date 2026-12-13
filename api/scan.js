// Vercel serverless function: relays barcodes from a phone to a computer using a 6-digit pairing code.
module.exports = async (req, res) => {
  const U = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const T = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  const q = req.query || {};
  if (q.ping) return res.status(U && T ? 200 : 500).json({ ok: !!(U && T) });
  if (!U || !T) return res.status(500).json({ error: 'database not configured' });
  const code = String(q.code || '');
  if (!/^\d{6}$/.test(code)) return res.status(400).json({ error: 'bad code' });
  const key = 'scan:' + code;
  const run = async (cmd) => (await fetch(U, { method: 'POST', headers: { Authorization: 'Bearer ' + T }, body: JSON.stringify(cmd) })).json();
  if (req.method === 'POST') {
    const c = String((req.body && req.body.c) || '').slice(0, 64);
    if (!c) return res.status(400).json({ error: 'empty' });
    await run(['RPUSH', key, c]);
    await run(['EXPIRE', key, 3600]);
    return res.status(200).json({ ok: true });
  }
  if (req.method === 'GET') {
    const j = await run(['LPOP', key, 20]);
    return res.status(200).json({ items: j.result || [] });
  }
  res.status(405).end();
};
