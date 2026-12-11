'use client';
import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { waLink } from '@/lib/links';

const clean = (v, max) => String(v || '').replace(/[\r\u0000-\u0008]/g, '').trim().slice(0, max);

// بيجهّز رسالة واتساب بالبيانات (من غير backend ومن غير تخزين أي بيانات)
export default function ContactForm({ form: f, site, ui }) {
  const [err, setErr] = useState('');
  const inp = 'w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-400/30';
  const lab = 'mb-1.5 block text-xs font-bold text-ink/70';

  function onSubmit(e) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const name = clean(d.get('name'), 80), phone = clean(d.get('phone'), 30);
    if (!name || !/^[+\d\s-]{7,20}$/.test(phone)) { setErr(ui.formError); return; }
    setErr('');
    const msg = [
      ui.waHello.replace('{name}', name), `${ui.waPhone}: ${phone}`, `${ui.waService}: ${clean(d.get('service'), 60)}`,
      `${ui.waUnit}: ${clean(d.get('area'), 120) || '-'}`, `${ui.waNotes}: ${clean(d.get('message'), 600) || '-'}`,
    ].join('\n');
    window.open(waLink(site, msg), '_blank', 'noopener,noreferrer');
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-3xl border border-line bg-white p-5 md:p-8" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label><span className={lab}>{f.name}</span><input name="name" className={inp} autoComplete="name" maxLength={80} required /></label>
        <label><span className={lab}>{f.phone}</span><input name="phone" type="tel" className={inp} autoComplete="tel" maxLength={20} required /></label>
      </div>
      <label className="block"><span className={lab}>{f.service}</span>
        <select name="service" className={inp} defaultValue={f.services[0]}>{f.services.map((s) => <option key={s}>{s}</option>)}</select>
      </label>
      <label className="block"><span className={lab}>{f.area}</span><input name="area" className={inp} maxLength={120} /></label>
      <label className="block"><span className={lab}>{f.message}</span><textarea name="message" rows={4} className={inp} maxLength={600} /></label>
      {err && <p role="alert" className="text-sm font-semibold text-red-700">{err}</p>}
      <button className="press inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-400 px-6 py-3.5 text-sm font-bold text-ink hover:bg-gold-500"><MessageCircle size={17} /> {f.submit}</button>
      <p className="text-center text-[11px] text-ink/50">{f.note}</p>
    </form>
  );
}
