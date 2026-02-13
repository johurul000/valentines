import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="romantic-bg flex min-h-screen items-center justify-center p-4 text-center">
      <div className="max-w-sm rounded-3xl bg-white/80 p-8 shadow-romantic">
        <h1 className="text-2xl font-bold">Invite not found</h1>
        <p className="mt-2 text-sm text-berry/70">This link may have expired or was typed incorrectly.</p>
        <Link href="/" className="mt-4 inline-block rounded-full bg-rose px-5 py-2 font-semibold text-white">
          Create your own invite
        </Link>
      </div>
    </main>
  );
}
