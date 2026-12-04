export function buildGoogleFontsUrl(fontNames = []) {
  const clean = [...new Set(
    fontNames
      .map((n) => (typeof n === 'string' ? n.trim() : ''))
      .filter(Boolean)
  )];

  if (!clean.length) return null;

  const families = clean
    .map((name) => `family=${encodeURIComponent(name)}`)
    .join('&');

  return `https://fonts.googleapis.com/css2?${families}&display=swap`;
}