'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CardShell } from '@/components/card-shell';
import { supabaseClient } from '@/lib/supabase/client';

export default function AuthPage() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const sendOtp = async () => {
    setLoading(true);
    setMessage('');
    const { error } = await supabaseClient.auth.signInWithOtp({ phone });
    setLoading(false);
    if (error) return setMessage(error.message);
    setSent(true);
    setMessage('OTP sent!');
  };

  const verifyOtp = async () => {
    setLoading(true);
    setMessage('');
    const { error } = await supabaseClient.auth.verifyOtp({ phone, token: otp, type: 'sms' });
    setLoading(false);
    if (error) return setMessage(error.message);
    router.push('/dashboard');
  };

  return (
    <main className="romantic-bg flex min-h-screen items-center justify-center p-4">
      <CardShell className="w-full max-w-md">
        <h1 className="text-2xl font-bold">Login with mobile OTP</h1>
        <p className="mt-1 text-sm text-berry/80">No password. No email. Just phone + OTP.</p>

        <div className="mt-6 space-y-3">
          <input
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            type="tel"
            placeholder="+91XXXXXXXXXX"
            className="w-full rounded-2xl border border-rose/30 bg-white px-4 py-3 outline-none ring-rose focus:ring"
          />
          {!sent ? (
            <button
              onClick={sendOtp}
              disabled={loading || !phone}
              className="w-full rounded-full bg-rose px-4 py-3 font-semibold text-white disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send OTP'}
            </button>
          ) : (
            <>
              <input
                value={otp}
                onChange={(event) => setOtp(event.target.value)}
                type="text"
                placeholder="Enter OTP"
                className="w-full rounded-2xl border border-rose/30 bg-white px-4 py-3 outline-none ring-rose focus:ring"
              />
              <button
                onClick={verifyOtp}
                disabled={loading || !otp}
                className="w-full rounded-full bg-berry px-4 py-3 font-semibold text-white disabled:opacity-50"
              >
                {loading ? 'Verifying...' : 'Verify OTP'}
              </button>
            </>
          )}
          {message ? <p className="text-sm text-berry">{message}</p> : null}
        </div>
      </CardShell>
    </main>
  );
}
