import type { Metadata } from 'next';
import { PLAY_STORE_URL } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Aditya Maurya — Founder & CEO of SW Gyan Bhumi',
  description:
    'Meet Aditya Maurya, Founder & CEO of SW Gyan Bhumi — building high-speed UP Board Class 10 & 12 Science exam preparation tools for students.',
};

export default function AboutPage() {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Aditya Maurya',
    jobTitle: 'Founder & CEO',
    worksFor: {
      '@type': 'Organization',
      name: 'SW Gyan Bhumi',
      url: 'https://swgayanbhumi.in',
    },
  };

  return (
    <div className="rounded-2xl border border-[#262F40] bg-[#161B24] p-6 md:p-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <span className="rounded bg-[#FFB800]/15 px-3 py-1 text-xs font-extrabold text-[#FFB800]">
        FOUNDER &amp; CEO
      </span>
      <h1 className="mt-4 text-3xl font-extrabold">Aditya Maurya</h1>
      <p className="mt-1 text-sm font-bold text-[#00E5FF]">
        Founder &amp; CEO — SW Gyan Bhumi (UP Board Exam Prep 2027)
      </p>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#9AA5B8]">
        SW Gyan Bhumi की शुरुआत <strong className="text-[#F5F7FA]">Aditya Maurya</strong> ने
        UP Board कक्षा 10 और कक्षा 12 विज्ञान (PCM/PCB) के छात्रों को एक तेज़, साफ और
        परीक्षा-केंद्रित रिवीज़न प्लेटफॉर्म देने के उद्देश्य से की है — जहाँ 1,200+ PYQ PDFs,
        211 SVG Mind Maps, 50 MCQs/Chapter OMR क्विज़ और AI Doubt Solver एक ही जगह उपलब्ध हैं।
      </p>
      <div className="mt-6">
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-xl bg-[#FFB800] px-6 py-3 text-sm font-extrabold text-[#0D0F14]"
        >
          📲 Download SW Gyan Bhumi App
        </a>
      </div>
    </div>
  );
}
