import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { HackathonProvider } from '@/context/HackathonContext';
import { KofiWidget } from '@/components/common/KofiWidget';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'DevsHub — Global Online Hackathon Platform',
  description: 'Conduct, discover, and build in global online hackathons with squad matchmaking, live judging rubrics, prize pools, and automated leaderboards.',
  keywords: ['Hackathons', 'Online Hackathon', 'Developer Competition', 'AI Hackathon', 'Web3 Hackathon', 'Coding Challenge', 'Open Source'],
  openGraph: {
    title: 'DevsHub — Global Online Hackathon Platform',
    description: 'Empowering creators, organizers, and judges to run world-class online hackathons.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#080c14] text-slate-100 selection:bg-blue-600 selection:text-white">
        <HackathonProvider>
          {children}
        </HackathonProvider>
        <KofiWidget />
      </body>
    </html>
  );
}
