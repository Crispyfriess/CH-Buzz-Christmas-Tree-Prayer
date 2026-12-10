const TABLE = 'prayers';

function config() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return { url: url.replace(/\/$/, ''), key, isPublishable: key.startsWith('sb_publishable_') };
}

module.exports = async function handler(req, res) {
  const settings = config();
  if (!settings) return res.status(503).json({ error: 'Shared prayer storage is not configured.' });

  const headers = {
    apikey: settings.key,
    'Content-Type': 'application/json',
  };
  if (!settings.isPublishable) headers.Authorization = `Bearer ${settings.key}`;

  try {
    if (req.method === 'GET') {
      const response = await fetch(`${settings.url}/rest/v1/${TABLE}?select=id,kind,name,zone,prayer,created_at&order=created_at.asc`, { headers });
      const body = await response.json();
      if (!response.ok) return res.status(response.status).json({ error: 'Could not load prayers.' });
      return res.status(200).json(body);
    }

    if (req.method === 'POST') {
      const { kind, name, zone, prayer } = req.body || {};
      const zones = ['North East', 'North West', 'Central', 'East', 'West', 'Other'];
      if (!['prayer', 'wishlist'].includes(kind) ||
          typeof name !== 'string' || !name.trim() || name.trim().length > 48 ||
          typeof prayer !== 'string' || !prayer.trim() || prayer.trim().length > 500 ||
          !zones.includes(zone)) {
        return res.status(400).json({ error: 'Please check your name, zone, and prayer.' });
      }
      const response = await fetch(`${settings.url}/rest/v1/${TABLE}`, {
        method: 'POST', headers: { ...headers, Prefer: 'return=representation' },
        body: JSON.stringify({ kind, name: name.trim(), zone, prayer: prayer.trim() }),
      });
      const body = await response.json();
      if (!response.ok) return res.status(response.status).json({ error: 'Could not save your prayer.' });
      return res.status(201).json(body[0]);
    }

    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  } catch {
    return res.status(502).json({ error: 'Prayer storage is temporarily unavailable.' });
  }
};
