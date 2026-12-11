import { notFound } from 'next/navigation';

// أي مسار مش موجود جوه /en أو /ar = 404
export default function Rest() {
  notFound();
}
