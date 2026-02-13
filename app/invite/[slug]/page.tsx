import { notFound } from 'next/navigation';
import { CardShell } from '@/components/card-shell';
import { InviteInteraction } from '@/components/invite/invite-interaction';
import { getSupabaseServer } from '@/lib/supabase/server';

export const revalidate = 60;

export default async function InvitePage({ params }: { params: { slug: string } }) {
  const supabase = getSupabaseServer();
  const { data } = await supabase
    .from('invites')
    .select('slug, valentine_name, message, accepted')
    .eq('slug', params.slug)
    .maybeSingle();

  if (!data) notFound();

  return (
    <main className="romantic-bg flex min-h-screen items-center justify-center p-4">
      <CardShell className="w-full max-w-lg text-center">
        <p className="text-sm uppercase tracking-wide text-rose">A special message just for you</p>
        <h1 className="mt-3 text-3xl font-bold">Hey {data.valentine_name} 💘</h1>
        <p className="mt-3 rounded-2xl bg-white p-4 text-sm text-berry/80">{data.message || 'You make my world brighter every day.'}</p>
        <InviteInteraction slug={data.slug} valentineName={data.valentine_name} />
      </CardShell>
    </main>
  );
}
