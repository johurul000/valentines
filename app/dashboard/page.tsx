'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { CardShell } from '@/components/card-shell';
import { supabaseClient } from '@/lib/supabase/client';
import { env } from '@/lib/env';
import { Invite } from '@/lib/types';
import { buildWhatsAppShareText, createSlug } from '@/lib/utils';

type FormState = {
  valentineName: string;
  message: string;
};

const initialForm: FormState = { valentineName: '', message: '' };

export default function DashboardPage() {
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [invites, setInvites] = useState<Invite[]>([]);
  const [form, setForm] = useState<FormState>(initialForm);
  const [feedback, setFeedback] = useState('');

  const activeInvite = useMemo(() => invites[0], [invites]);

  useEffect(() => {
    supabaseClient.auth.getUser().then(({ data }) => {
      if (!data.user) return;
      setUserId(data.user.id);
      loadInvites();
    });
  }, []);

  const loadInvites = async () => {
    const { data } = await supabaseClient
      .from('invites')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20);

    if (data) setInvites(data as Invite[]);
  };

  const createInvite = async () => {
    if (!userId || !form.valentineName) return;
    setLoading(true);
    setFeedback('');

    const slug = createSlug(form.valentineName);
    const { error } = await supabaseClient.from('invites').insert({
      inviter_id: userId,
      slug,
      valentine_name: form.valentineName,
      message: form.message
    });

    setLoading(false);
    if (error) {
      setFeedback(error.message);
      return;
    }

    setForm(initialForm);
    setFeedback('Invite created ❤️');
    await loadInvites();
  };

  const shareLink = activeInvite ? `${env.siteUrl}/invite/${activeInvite.slug}` : '';
  const whatsAppUrl = activeInvite ? buildWhatsAppShareText(activeInvite.valentine_name, shareLink) : '#';

  return (
    <main className="romantic-bg min-h-screen p-4">
      <div className="mx-auto max-w-lg space-y-4 py-6">
        <CardShell>
          <h1 className="text-2xl font-bold">Create invitation</h1>
          <p className="mt-1 text-sm text-berry/80">One link. One yes. Infinite romance.</p>

          <div className="mt-4 space-y-3">
            <input
              value={form.valentineName}
              onChange={(event) => setForm((prev) => ({ ...prev, valentineName: event.target.value }))}
              placeholder="Valentine's name"
              className="w-full rounded-2xl border border-rose/30 px-4 py-3"
            />
            <textarea
              value={form.message}
              onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
              placeholder="Write a sweet message"
              rows={4}
              className="w-full rounded-2xl border border-rose/30 px-4 py-3"
            />
            <button
              onClick={createInvite}
              disabled={loading || !userId}
              className="w-full rounded-full bg-rose px-4 py-3 font-semibold text-white disabled:opacity-50"
            >
              {loading ? 'Creating...' : 'Generate invite link'}
            </button>
            {feedback ? <p className="text-sm text-berry">{feedback}</p> : null}
          </div>
        </CardShell>

        {activeInvite ? (
          <CardShell>
            <h2 className="text-xl font-semibold">Latest invite</h2>
            <p className="mt-2 break-all rounded-xl bg-white px-3 py-2 text-sm">{shareLink}</p>
            <div className="mt-3 flex gap-2">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-full bg-[#25D366] px-4 py-3 text-center font-semibold text-white"
              >
                Share on WhatsApp
              </a>
              <Link href={`/invite/${activeInvite.slug}`} className="rounded-full bg-berry px-4 py-3 font-semibold text-white">
                Preview
              </Link>
            </div>
          </CardShell>
        ) : null}

        <CardShell>
          <h3 className="text-lg font-semibold">Recent invites</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {invites.map((invite) => (
              <li key={invite.id} className="flex items-center justify-between rounded-xl bg-white px-3 py-2">
                <span>{invite.valentine_name}</span>
                <span>{invite.accepted ? 'Accepted ✅' : 'Pending ⏳'}</span>
              </li>
            ))}
            {invites.length === 0 ? <li className="text-berry/70">No invites yet.</li> : null}
          </ul>
        </CardShell>
      </div>
    </main>
  );
}
