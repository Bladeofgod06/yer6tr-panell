import { NextRequest, NextResponse } from 'next/server';
import { getUser } from '@/lib/session';
import { listApplications, saveApplication } from '@/lib/store';
import { Application } from '@/lib/types';
import crypto from 'crypto';

export async function GET() {
  const user = getUser();
  if (!user?.isStaff) return NextResponse.json({ error: 'Yetkisiz erişim.' }, { status: 403 });
  return NextResponse.json({ applications: await listApplications() });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Geçersiz veri.' }, { status: 400 });
  const required = ['discordId', 'discordName', 'age', 'experience', 'reason', 'contribution'];
  for (const key of required) if (!String(body[key] || '').trim()) return NextResponse.json({ error: `${key} alanı boş olamaz.` }, { status: 400 });

  const apps = await listApplications();
  const old = apps.find(a => a.discordId === String(body.discordId).trim() && a.status !== 'pending');
  if (old) return NextResponse.json({ error: 'Bu Discord ID için daha önce kesin karar verilmiş. Tekrar başvuru alınamaz.' }, { status: 409 });
  const pending = apps.find(a => a.discordId === String(body.discordId).trim() && a.status === 'pending');
  if (pending) return NextResponse.json({ error: 'Bu Discord ID için zaten bekleyen başvuru var.' }, { status: 409 });

  const app: Application = {
    id: crypto.randomUUID(),
    discordId: String(body.discordId).trim(),
    discordName: String(body.discordName).trim(),
    age: String(body.age).trim(),
    steamHex: String(body.steamHex || '').trim(),
    experience: String(body.experience).trim(),
    reason: String(body.reason).trim(),
    contribution: String(body.contribution).trim(),
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  await saveApplication(app);
  return NextResponse.json({ application: app });
}
