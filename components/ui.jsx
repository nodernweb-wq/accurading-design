import Link from 'next/link';

export function R({ as: T = 'div', i = 0, className = '', children, ...p }) {
  return <T className={`reveal ${className}`} style={{ '--d': `${i * 60}ms` }} {...p}>{children}</T>;
}
export const Container = ({ className = '', children }) => (
  <div className={`mx-auto w-full max-w-6xl px-5 md:px-8 ${className}`}>{children}</div>
);
export const Eyebrow = ({ children, className = '', ...p }) => (
  <p className={`text-[11px] font-bold uppercase tracking-[0.22em] text-gold-700 ${className}`} {...p}>{children}</p>
);
export function Heading({ eyebrow, title, text, center = false, className = '' }) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      {eyebrow && <R as="div"><Eyebrow>{eyebrow}</Eyebrow></R>}
      <R i={1} as="h2" className="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">{title}</R>
      {text && <R i={2} as="p" className="mt-4 text-[15px] leading-relaxed text-ink/70 md:text-base">{text}</R>}
    </div>
  );
}

const variants = {
  gold: 'bg-gold-400 text-onaccent hover:bg-gold-500',
  dark: 'bg-button text-buttontext hover:bg-button/85',
  ghost: 'border border-ink/20 text-ink hover:bg-ink/5',
  light: 'bg-ivory text-ink hover:bg-card',
  'outline-light': 'border border-bannertext/30 text-bannertext hover:bg-bannertext/10',
};
export function Btn({ href, variant = 'gold', external = false, className = '', children }) {
  const cls = `press inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold ${variants[variant]} ${className}`;
  return external
    ? <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>
    : <Link href={href} className={cls}>{children}</Link>;
}
