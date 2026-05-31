import { NextRequest, NextResponse } from 'next/server';
import { getUser } from '@/lib/session';
import { updateApplication } from '@/lib/store';
import { onApproveApplication } from '@/lib/txadmin';

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const user = getUser();
  if (!user?.isStaff) return NextResponse.json({ error: 'Yetkisiz erişim.' }, { status: 403 });
  const body = await req.json().catch(() => null);
  const status = body?.status;
  if (!['approved', 'rejected'].includes(status)) return NextResponse.json({ error: 'Durum sadece approved/rejected olabilir.' }, { status: 400 });
  try {
    const app = await updateApplication(params.id, { status, decisionNote: String(body.note || ''), decidedAt: new Date().toISOString(), decidedBy: `${user.username} (${user.id})` });
    if (!app) return NextResponse.json({ error: 'Başvuru bulunamadı.' }, { status: 404 });
    const txadmin = status === 'approved' ? await onApproveApplication(app) : { skipped: true };
    return NextResponse.json({ application: app, txadmin });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'İşlem yapılamadı.' }, { status: 409 });
  }
}
