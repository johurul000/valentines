'use client';

import { useMemo, useState } from 'react';
import { supabaseClient } from '@/lib/supabase/client';

type InviteInteractionProps = {
  slug: string;
  valentineName: string;
};

const MAX_NO_TRIES = 7;

export function InviteInteraction({ slug, valentineName }: InviteInteractionProps) {
  const [noTries, setNoTries] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [saving, setSaving] = useState(false);

  const noStyle = useMemo(() => {
    if (noTries === 0) return {};
    const x = Math.random() * 65;
    const y = Math.random() * 70;
    return {
      position: 'absolute' as const,
      left: `${x}%`,
      top: `${y}%`,
      transform: 'translate(-50%, -50%)'
    };
  }, [noTries]);

  const handleNo = () => {
    setNoTries((prev) => Math.min(prev + 1, MAX_NO_TRIES));
  };

  const handleYes = async () => {
    setSaving(true);
    await supabaseClient
      .from('invites')
      .update({ accepted: true, accepted_at: new Date().toISOString() })
      .eq('slug', slug)
      .eq('accepted', false);
    setAccepted(true);
    setSaving(false);
  };

  return (
    <div className="relative mt-8 min-h-[210px] rounded-3xl bg-white/80 p-5 text-center shadow-romantic">
      {!accepted ? (
        <>
          <p className="text-lg font-semibold">{valentineName}, will you be my Valentine?</p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              onClick={handleYes}
              disabled={saving}
              className="rounded-full bg-rose px-6 py-3 font-semibold text-white shadow-lg shadow-rose/30"
            >
              {saving ? 'Saving...' : 'Yes ❤️'}
            </button>
            {noTries < MAX_NO_TRIES ? (
              <button
                onMouseEnter={handleNo}
                onTouchStart={handleNo}
                onClick={handleNo}
                style={noStyle}
                className="rounded-full border border-berry/30 bg-white px-6 py-3 font-semibold text-berry transition"
              >
                No 💔
              </button>
            ) : null}
          </div>
          <p className="mt-16 text-xs text-berry/70">No attempts: {noTries}</p>
        </>
      ) : (
        <div className="space-y-3">
          <div className="text-5xl">🎉💖✨</div>
          <h2 className="text-2xl font-bold">Yay! {valentineName} said yes!</h2>
          <p className="text-sm text-berry/80">Love level unlocked. Share a screenshot and tag your story 💌</p>
        </div>
      )}
    </div>
  );
}
