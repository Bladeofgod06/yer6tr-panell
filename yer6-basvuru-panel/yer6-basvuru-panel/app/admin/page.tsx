'use client';
import { useEffect, useState } from 'react';

type App = { id:string; discordId:string; discordName:string; age:string; steamHex?:string; experience:string; reason:string; contribution:string; status:'pending'|'approved'|'rejected'; createdAt:string; decidedAt?:string; decidedBy?:string; decisionNote?:string };

export default function Admin() {
  const [apps, setApps] = useState<App[]>([]);
  const [me, setMe] = useState<any>(null);
  const [msg, setMsg] = useState('');

  async function load() {
    const meRes = await fetch('/api/me'); const meData = await meRes.json(); setMe(meData.user);
    const res = await fetch('/api/applications'); const data = await res.json();
    if (!res.ok) return setMsg(data.error || 'Yetkili paneli açılamadı. Discord rolünü kontrol et.');
    setApps(data.applications);
  }
  useEffect(() => { load(); }, []);

  async function decide(id: string, status: 'approved'|'rejected') {
    const note = prompt(status === 'approved' ? 'Onay notu:' : 'Red nedeni:') || '';
    const res = await fetch(`/api/applications/${id}/status`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status, note }) });
    const data = await res.json();
    if (!res.ok) return alert(data.error || 'İşlem başarısız.');
    await load();
  }

  return <main className="wrap">
    <div className="top"><div className="logo">YER6 Yetkili Paneli</div><div className="row"><span className="muted small">{me ? `${me.username} • ${me.isStaff ? 'Yetkili' : 'Yetkisiz'}` : 'Kontrol ediliyor...'}</span><a className="btn secondary" href="/api/auth/logout">Çıkış</a></div></div>
    {msg && <div className="notice">{msg}</div>}
    <div className="card">
      <h2>Başvurular</h2>
      <p className="muted">Onay veya red verilen başvuru tekrar değiştirilemez.</p>
      <div className="table">
        {apps.map(a => <div className="appitem" key={a.id}>
          <div className="row" style={{justifyContent:'space-between'}}><b>{a.discordName}</b><span className={`badge ${a.status}`}>{a.status}</span></div>
          <p className="muted small">Discord ID: {a.discordId} • Yaş: {a.age} • Steam: {a.steamHex || '-'}</p>
          <div className="hr" />
          <p><b>Deneyim:</b> {a.experience}</p>
          <p><b>Neden:</b> {a.reason}</p>
          <p><b>Katkı:</b> {a.contribution}</p>
          {a.decisionNote && <p className="muted"><b>Karar Notu:</b> {a.decisionNote}</p>}
          {a.status === 'pending' && <div className="row"><button className="btn green" onClick={() => decide(a.id, 'approved')}>Onayla</button><button className="btn" onClick={() => decide(a.id, 'rejected')}>Reddet</button></div>}
        </div>)}
        {!apps.length && <p className="muted">Henüz başvuru yok.</p>}
      </div>
    </div>
  </main>;
}
