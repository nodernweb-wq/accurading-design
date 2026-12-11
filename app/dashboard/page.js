import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { csrfToken } from '@/lib/security';
import { getEditorContent } from '@/lib/content';
import Editor from '@/components/dashboard/Editor';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const user = await requireAdmin();
  if (!user) redirect('/dashboard/login');

  let data, csrf;
  try {
    [data, csrf] = await Promise.all([getEditorContent(), csrfToken()]);
  } catch (e) {
    console.error('[dashboard] load failed:', e?.message || e);
    return (
      <main className="grid min-h-screen place-items-center px-5">
        <div className="max-w-md rounded-3xl bg-ivory p-6 shadow-xl">
          <h1 className="font-display text-2xl font-bold">Could not load the dashboard</h1>
          <p className="mt-2 text-sm text-ink/70">The server could not read the content from Firebase, or CSRF_SECRET is missing. Check the Vercel logs for the exact reason.</p>
        </div>
      </main>
    );
  }
  return <Editor initial={data.en} initialAr={data.ar} email={user.email} csrf={csrf} />;
}
