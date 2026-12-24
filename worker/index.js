/* Receptor de visitas del portafolio (Cloudflare Worker + D1).
   No guarda la IP ni el user-agent. Las filas se borran a los 12 meses. */
const text = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, '').slice(0, max) : '');
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|curl|wget|python/i;

export default {
  async fetch(req, env) {
    const headers = { 'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN, Vary: 'Origin' };
    const reply = (status) => new Response(null, { status, headers });

    if (req.method !== 'POST') return reply(405);
    if (req.headers.get('Origin') !== env.ALLOWED_ORIGIN) return reply(403);
    if (BOT.test(req.headers.get('User-Agent') ?? '')) return reply(204);

    /* La IP solo se usa al vuelo para limitar abusos. */
    const ip = req.headers.get('CF-Connecting-IP') ?? 'unknown';
    if (env.LIMITER && !(await env.LIMITER.limit({ key: ip })).success) return reply(429);

    if (Number(req.headers.get('Content-Length') ?? 0) > 1024) return reply(413);
    const raw = await req.text();
    if (raw.length > 1024) return reply(413);
    let d;
    try { d = JSON.parse(raw); } catch { return reply(400); }
    if (!d || typeof d.path !== 'string' || !d.path.startsWith('/')) return reply(400);

    const cf = req.cf ?? {};
    await env.DB.prepare(
      'INSERT INTO visits (path, ref, referrer, lang, device, country, city, network) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    ).bind(
      text(d.path, 128), text(d.ref, 64), text(d.referrer, 128), text(d.lang, 16),
      d.device === 'mobile' ? 'mobile' : 'desktop',
      text(cf.country, 2), text(cf.city, 64), text(cf.asOrganization, 128),
    ).run();
    return reply(204);
  },

  async scheduled(_event, env) {
    await env.DB.prepare("DELETE FROM visits WHERE at < datetime('now', '-12 months')").run();
  },
};
