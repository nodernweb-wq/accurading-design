import { PencilRuler, Hammer, Armchair, ClipboardCheck } from 'lucide-react';
const icons = { design: PencilRuler, finishing: Hammer, furniture: Armchair, management: ClipboardCheck };
export default function ServiceIcon({ name, size = 22 }) {
  const Icon = icons[name] ?? PencilRuler;
  return <Icon size={size} strokeWidth={1.6} aria-hidden="true" />;
}
