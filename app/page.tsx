import Link from 'next/link';
import { CardShell } from '@/components/card-shell';

export default function HomePage() {
  return (
    <main className="romantic-bg flex min-h-screen items-center justify-center p-4">
      <CardShell className="w-full max-w-md text-center">
        <p className="text-sm font-medium uppercase tracking-wider text-rose">Valentine Invitation Builder</p>
        <h1 className="mt-3 text-3xl font-bold">Create a playful invite in under 30 seconds 💌</h1>
        <p className="mt-3 text-sm text-berry/80">
          OTP login, personalized message, and one-tap WhatsApp sharing. Made for mobile-first users.
        </p>
        <Link
          href="/auth"
          className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-rose px-5 py-3 font-semibold text-white transition hover:opacity-90"
        >
          Start with phone OTP
        </Link>
      </CardShell>
    </main>
  );
}
