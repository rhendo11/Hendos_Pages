// Bulletin Board — Cloudflare Worker routes
// Add both blocks inside your main fetch handler's routing logic.
//
// Setup required:
//   1. Create a KV namespace in Cloudflare dashboard (name it BULLETIN_KV)
//   2. Bind it in wrangler.toml:
//        [[kv_namespaces]]
//        binding = "BULLETIN_KV"
//        id = "<your-kv-namespace-id>"
//   3. Deploy: npx wrangler deploy

// ── GET /bulletin — fetch all notes ──────────────────────────────────────────
if (path === '/bulletin' && request.method === 'GET') {
  const stored   = await env.BULLETIN_KV.get('messages');
  const messages = stored ? JSON.parse(stored) : [];
  return new Response(JSON.stringify(messages), {
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
  });
}

// ── POST /bulletin — save a new note ─────────────────────────────────────────
if (path === '/bulletin' && request.method === 'POST') {
  // Rate limit: 1 post per IP per 10 minutes
  const ip    = request.headers.get('CF-Connecting-IP') || 'unknown';
  const rlKey = `ratelimit-${ip}`;
  if (await env.BULLETIN_KV.get(rlKey)) {
    return new Response(JSON.stringify({ error: 'Rate limited' }), {
      status: 429,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    });
  }

  const { name, message } = await request.json();

  if (!name?.trim() || !message?.trim()) {
    return new Response(JSON.stringify({ error: 'Name and message required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    });
  }
  if (name.length > 50 || message.length > 280) {
    return new Response(JSON.stringify({ error: 'Too long' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    });
  }

  const stored   = await env.BULLETIN_KV.get('messages');
  const messages = stored ? JSON.parse(stored) : [];

  const newMsg = {
    id:      Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    name:    name.trim().slice(0, 50),
    message: message.trim().slice(0, 280),
    ts:      Date.now(),
  };

  messages.unshift(newMsg);
  if (messages.length > 100) messages.splice(100);

  await env.BULLETIN_KV.put('messages', JSON.stringify(messages));
  await env.BULLETIN_KV.put(rlKey, '1', { expirationTtl: 600 });

  return new Response(JSON.stringify(newMsg), {
    status: 201,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
