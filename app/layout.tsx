import type { Metadata } from 'next';
import Link from 'next/link';
import { PLAY_STORE_URL } from '@/lib/data';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.swgayanbhumi.in'),
  title: {
    default: 'SW Gyan Bhumi — UP Board 2027 Model Paper, PYQ & Notes (Class 10 & 12)',
    template: '%s | SW Gyan Bhumi',
  },
  description:
    'UP Board Class 10 & Class 12 Science 2027 Model Papers, 2015–2026 Previous Year Question Papers (PYQ), 211 SVG Mind Maps, Full & 10-Min Short Notes by Aditya Maurya.',
  keywords: [
    'UP Board 2027',
    'UPMSP Model Paper 2027',
    'UP Board Class 10 Question Paper PDF',
    'UP Board Class 12 Physics PYQ',
    'SW Gyan Bhumi',
    'Aditya Maurya',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi" className="dark">
      <body className="min-h-screen bg-[#0D0F14] text-[#F5F7FA] antialiased">
        <header className="sticky top-0 z-40 border-b border-[#262F40] bg-[#12161F]/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFB800] text-sm font-black text-[#0D0F14]">
                SW
              </span>
              <span className="text-lg font-extrabold tracking-tight text-[#F5F7FA]">
                SW Gyan Bhumi
              </span>
            </Link>
            <nav className="hidden items-center gap-5 text-sm font-semibold text-[#9AA5B8] md:flex">
              <Link href="/" className="hover:text-[#FFB800]">
                Home
              </Link>
              <Link href="/notes" className="hover:text-[#FFB800]">
                Chapter Notes
              </Link>
              <Link href="/up-board-time-table-2027" className="hover:text-[#FFB800]">
                Time Table 2027
              </Link>
              <Link href="/about" className="hover:text-[#FFB800]">
                Aditya Maurya (CEO)
              </Link>
            </nav>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[#FFB800] px-4 py-2 text-xs font-extrabold text-[#0D0F14] transition hover:opacity-90"
            >
              Download App
            </a>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>

        <footer className="mt-16 border-t border-[#262F40] bg-[#12161F] py-8 text-center text-xs text-[#9AA5B8]">
          <p className="font-bold text-[#F5F7FA]">
            SW Gyan Bhumi — Founded by Aditya Maurya (Founder &amp; CEO)
          </p>
          <p className="mt-1">
            UP Board Class 10th &amp; Class 12th Science Exam Prep 2027 •{' '}
            <Link href="/about" className="text-[#00E5FF] underline">
              About Founder
            </Link>{' '}
            •{' '}
            <Link href="/privacy-policy" className="text-[#00E5FF] underline">
              Privacy Policy
            </Link>{' '}
            •{' '}
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FFB800] underline"
            >
              Google Play App
            </a>
          </p>
        </footer>
      </body>
    </html>
  );
}
