'use client';
import { useState } from 'react';

export default function Home() {
  const [form, setForm] = useState({ discordId: '', discordName: '', age: '', steamHex: '', experience: '', reason: '', contribution: '' });
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg('');
    const res = await fetch('/api/applications', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    const data = await res.json(); setBusy(false);
    if (!res.ok) return setMsg(data.error || 'Başvuru gönderilemedi.');
    setMsg('Başvurun başarıyla alındı. Yetkililer panelde görebilir.');
    setForm({ discordId: '', discordName: '', age: '', steamHex: '', experience: '', reason: '', contribution: '' });
  }
  const set = (k: string, v: string) => setForm(s => ({ ...s, [k]: v }));

  return <main className="wrap">
    <div className="top"><div className="logo">YER6 ROLEPLAY</div><a className="btn secondary" href="/api/auth/discord/login">Discord ile Yetkili Girişi</a></div>
    <section className="hero grid cols">
      <div>
        <h1 className="title">Yetkili Başvuru Sistemi</h1>
        <p className="muted">Başvurular tek seferlik karar mantığıyla çalışır. Bir başvuru onaylandı veya reddedildiğinde tekrar beklemeye alınamaz.</p>
        <div className="notice">TXAdmin bağlantısı hazır altyapı olarak eklendi. ENV bilgileri girilince onaylanan başvuruda whitelist endpointi tetiklenir.</div>
      </div>
      <form onSubmit={submit} className="card grid">
        <input placeholder="Discord ID" value={form.discordId} onChange={e => set('discordId', e.target.value)} />
        <input placeholder="Discord Adı" value={form.discordName} onChange={e => set('discordName', e.target.value)} />
        <input placeholder="Yaş" value={form.age} onChange={e => set('age', e.target.value)} />
        <input placeholder="Steam Hex / Lisans ID (varsa)" value={form.steamHex} onChange={e => set('steamHex', e.target.value)} />
        <textarea placeholder="Daha önce yetkililik yaptın mı?" value={form.experience} onChange={e => set('experience', e.target.value)} />
        <textarea placeholder="Neden yetkili olmak istiyorsun?" value={form.reason} onChange={e => set('reason', e.target.value)} />
        <textarea placeholder="Sunucuya ne katabilirsin?" value={form.contribution} onChange={e => set('contribution', e.target.value)} />
        <button className="btn" disabled={busy}>{busy ? 'Gönderiliyor...' : 'Başvuruyu Gönder'}</button>
        {msg && <p className="muted">{msg}</p>}
      </form>
    </section>
  </main>;
}
