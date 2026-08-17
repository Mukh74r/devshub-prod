import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { HackathonProvider } from '@/context/HackathonContext';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#080c14',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://devshub.org'),
  title: {
    default: 'DevsHub — Open-Source Global Online Hackathon Platform',
    template: '%s | DevsHub',
  },
  description: 'Conduct, discover, and build in global online hackathons with squad matchmaking, 4-step submission wizard, live judging rubrics, prize pools, and automated leaderboards.',
  keywords: [
    'Hackathons',
    'Online Hackathon',
    'Developer Competition',
    'AI Hackathon',
    'Web3 Hackathon',
    'Coding Challenge',
    'Open Source',
    'Next.js 16',
    'React 19',
    'Hackathon Operating System',
    'Squad Matchmaker',
  ],
  authors: [{ name: 'DevsHub Core Team' }],
  creator: 'DevsHub',
  publisher: 'DevsHub',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'DevsHub — Open-Source Global Online Hackathon Platform',
    description: 'Empowering builders, organizers, and judges to run world-class virtual hackathons with real-time scoring and squad matchmaking.',
    url: 'https://devshub.org',
    siteName: 'DevsHub',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DevsHub — Open-Source Global Online Hackathon Platform',
    description: 'Host, organize, and compete in virtual hackathons with skill-based matchmaking, weighted rubric scoring, and live arena leaderboards.',
    creator: '@devshub',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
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
      </body>
    </html>
  );
}
