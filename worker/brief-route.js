// Daily Brief — Cloudflare Worker route
// Add this inside your main fetch handler's routing block, before the 404 return.
// Requires: ANTHROPIC_API_KEY secret (already set for /ask route)

if (path === '/brief' && request.method === 'POST') {
  const { mode, time, date, weather, tasks, doneToday, events } = await request.json();

  const weatherLine = weather
    ? `Weather: ${weather.condition}, ${weather.temp}°${weather.unit} (high ${weather.high}°, low ${weather.low}°).`
    : 'Weather: unavailable.';

  const taskLine = tasks.length
    ? `Active tasks: ${tasks.map(t => `${t.text} (${t.priority})`).join('; ')}.`
    : 'No active tasks.';

  const calLabel = mode === 'morning' ? "Today's calendar" : "Tomorrow's calendar";
  const eventLine = events.length
    ? `${calLabel}: ${events.map(e => e.title + (e.time ? ` at ${e.time}` : '')).join('; ')}.`
    : `${calLabel}: clear.`;

  const userPrompt = mode === 'morning'
    ? `Write Ryan's morning brief. It's ${date} at ${time}.\n${weatherLine}\n${taskLine}\n${eventLine}\n\nOpen with the weather — make it feel like the morning. Move naturally through his day. End with one clear intention worth carrying.`
    : mode === 'evening'
    ? `Write Ryan's evening reflection. It's ${date} at ${time}.\n${doneToday} tasks completed today. ${tasks.length} still open.\n${eventLine}\n\nBegin in stillness. Acknowledge the day. Let the open tasks go gently. End with a thought worth sleeping on.`
    : `Write Ryan a brief midday check-in. It's ${date} at ${time}.\n${weatherLine}\n${taskLine}\n\nGrounded and short. What matters right now. One moment of clarity in the middle of the day.`;

  const aiRes = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 350,
      system: `You are Hendo — Ryan's calm, philosophical daily voice. Rooted in Stoicism and presence. Speak in short, clear sentences. No bullet points, no markdown, no lists. Pure flowing prose meant to be heard aloud. Aim for 150-200 words — about 60-75 seconds when spoken.`,
      messages: [{ role: 'user', content: userPrompt }],
    }),
  });

  const aiData = await aiRes.json();
  const brief = aiData.content?.[0]?.text || 'Unable to generate brief.';

  return new Response(JSON.stringify({ brief }), {
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
