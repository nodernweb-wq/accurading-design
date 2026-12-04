'use client';
import { useState } from 'react';
import { useEd } from './ctx';
import { Group } from './fields';

const fmt = (b) => (b > 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.round(b / 1024)} KB`);

export default function StoragePanel() {
  const { csrf, dirty } = useEd();
  const [r, setR] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  async function run(dryRun) {
    if (!dryRun && !window.confirm('Delete all unused files from storage? This cannot be undone.')) return;
    setBusy(true); setErr('');
    try {
      const res = await fetch('/api/media/cleanup', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-csrf-token': csrf }, body: JSON.stringify({ dryRun }) });
      const data = await res.json();
      if (!res.ok) throw new Error();
      setR(data);
    } catch { setErr('Could not check storage. Try again.'); }
    setBusy(false);
  }
  const btn = 'press rounded-full px-4 py-2 text-xs font-bold disabled:opacity-50';
  return (
    <Group title="Media storage" hint="Files that were uploaded but are no longer used anywhere on the site (older than 1 hour) can be removed to free up storage. Files you remove and save are deleted automatically.">
      {dirty && <p className="rounded-xl bg-amber-100 p-3 text-xs font-medium text-amber-900">You have unsaved changes. Save first, otherwise files you just uploaded may look unused.</p>}
      <div className="flex flex-wrap gap-2">
        <button className={`${btn} border border-ink/20 bg-white`} disabled={busy} onClick={() => run(true)}>{busy ? 'Checking…' : 'Check storage'}</button>
        {r && r.unused > 0 && <button className={`${btn} bg-ink text-ivory`} disabled={busy} onClick={() => run(false)}>Delete {r.unused} unused file{r.unused > 1 ? 's' : ''}</button>}
      </div>
      {err && <p role="alert" className="text-xs font-medium text-red-700">{err}</p>}
      {r && (
        <ul className="space-y-1 text-sm">
          <li>Files stored: <b>{r.total}</b> ({fmt(r.totalBytes)})</li>
          <li>Unused: <b>{r.unused}</b> ({fmt(r.unusedBytes)})</li>
          {r.deleted > 0 && <li className="font-bold text-green-800">Deleted {r.deleted} files ✓</li>}
        </ul>
      )}
    </Group>
  );
}
