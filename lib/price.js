// بيجمع السعر (من) والسعر (إلى) في نص واحد، ولو "إلى" فاضي بيرجّع السعر لوحده
const prefix = (s) => /^\D*/.exec(s)?.[0].trim() ?? '';

export function priceText(from, to) {
  const a = String(from ?? '').trim();
  const b = String(to ?? '').trim();
  if (!b) return a;
  const p = prefix(a); // مثلاً "EGP": منكررهاش في الرقم التاني
  const rest = p && b.toLowerCase().startsWith(p.toLowerCase()) ? b.slice(p.length).trim() : b;
  return `${a} – ${rest}`;
}