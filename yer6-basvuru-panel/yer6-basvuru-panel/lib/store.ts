import { Application } from './types';

let memory: Application[] = [];

const kvUrl = process.env.KV_REST_API_URL;
const kvToken = process.env.KV_REST_API_TOKEN;
const KEY = 'yer6:applications';

async function kvGet(): Promise<Application[] | null> {
  if (!kvUrl || !kvToken) return null;
  const res = await fetch(`${kvUrl}/get/${KEY}`, { headers: { Authorization: `Bearer ${kvToken}` }, cache: 'no-store' });
  if (!res.ok) return null;
  const data = await res.json();
  return data.result ? JSON.parse(data.result) : [];
}

async function kvSet(apps: Application[]) {
  if (!kvUrl || !kvToken) return false;
  const res = await fetch(`${kvUrl}/set/${KEY}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${kvToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(JSON.stringify(apps))
  });
  return res.ok;
}

export async function listApplications() {
  return (await kvGet()) ?? memory;
}

export async function saveApplication(app: Application) {
  const apps = await listApplications();
  apps.unshift(app);
  if (!(await kvSet(apps))) memory = apps;
  return app;
}

export async function updateApplication(id: string, patch: Partial<Application>) {
  const apps = await listApplications();
  const idx = apps.findIndex(a => a.id === id);
  if (idx === -1) return null;
  const current = apps[idx];
  if (current.status !== 'pending') throw new Error('Bu başvuru zaten karara bağlanmış. Tekrar değiştirilemez.');
  apps[idx] = { ...current, ...patch };
  if (!(await kvSet(apps))) memory = apps;
  return apps[idx];
}
