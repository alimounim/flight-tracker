import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SkyTrack - Premium Flight Lookup',
  description: 'Real-time flight status and details with a modern interface.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-indigo-500/30 selection:text-indigo-200">
        {children}
      </body>
    </html>
  );
}
