export async function txAdminRequest(path: string, body: unknown) {
  const base = process.env.TXADMIN_BASE_URL;
  const token = process.env.TXADMIN_API_TOKEN;
  if (!base || !token) return { skipped: true, reason: 'TXAdmin env ayarlı değil' };
  const res = await fetch(`${base.replace(/\/$/, '')}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(body)
  });
  const text = await res.text();
  return { ok: res.ok, status: res.status, response: text };
}

export async function onApproveApplication(app: { discordId: string; steamHex?: string; discordName: string }) {
  const path = process.env.TXADMIN_APPROVE_PATH || '/api/yer6/whitelist';
  return txAdminRequest(path, app);
}
