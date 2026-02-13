import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Valentine Invite',
  description: 'Create playful WhatsApp-friendly Valentine invitations.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
