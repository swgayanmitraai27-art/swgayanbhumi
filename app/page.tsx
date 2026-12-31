import Link from 'next/link';
import { getAllPapers, PLAY_STORE_URL } from '@/lib/data';

export default async function HomePage() {
  const papers = await getAllPapers();
  const previewPapers = papers.slice(0, 6);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: 'SW Gyan Bhumi — UP Board 2027',
    operatingSystem: 'ANDROID',
    applicationCategory: 'EducationApplication',
    url: PLAY_STORE_URL,
    author: {
      '@type': 'Person',
      name: 'Aditya Maurya',
      jobTitle: 'Founder & CEO',
    },
  };

  return (
    <div className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Hero Section */}
      <section className="rounded-2xl border border-[#262F40] bg-[#161B24] p-6 md:p-10">
        <span className="inline-block rounded-md bg-[#00E5FF]/15 px-3 py-1 text-xs font-extrabold text-[#00E5FF]">
          UP BOARD EXAM PREP 2027 • CLASS 10th &amp; 12th SCIENCE
        </span>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
          UP Board 2027 Model Papers, 2015–2026 PYQs &amp; Mind Maps
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[#9AA5B8] md:text-base">
          यूपी बोर्ड कक्षा 10 व कक्षा 12 विज्ञान (PCM/PCB) के 1,200+ पिछले वर्षों के पेपर,
          211 ज़ूम करने योग्य SVG Mind Maps, और 50 MCQs प्रति चैप्टर OMR क्विज़।
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#FFB800] px-6 py-3.5 text-sm font-extrabold text-[#0D0F14]"
          >
            📲 Download SW Gyan Bhumi App (Free)
          </a>
          <Link
            href="/up-board-time-table-2027"
            className="rounded-xl border border-[#262F40] bg-[#12161F] px-6 py-3.5 text-sm font-bold text-[#F5F7FA]"
          >
            📅 UP Board 2027 Time Table
          </Link>
        </div>
      </section>

      {/* Preview List (First 6 shown, rest locked behind App Download CTA) */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-extrabold">
            Latest UP Board Papers &amp; Notes ({papers.length}+ Available)
          </h2>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-extrabold text-[#FFB800]"
          >
            Unlock All in App →
          </a>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {previewPapers.map((p, idx) => (
            <Link
              key={p.id}
              href={`/paper/${p.slug}`}
              className="rounded-2xl border border-[#262F40] bg-[#161B24] p-5 transition hover:border-[#FFB800]"
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="rounded bg-[#FFB800]/15 px-2 py-0.5 text-[#FFB800]">
                  Class {p.class} • {p.subject}
                </span>
                <span className="text-[#00E5FF]">
                  {idx < 3 ? 'FREE PREVIEW' : '🔒 APP ONLY'}
                </span>
              </div>
              <h3 className="mt-3 text-base font-extrabold text-[#F5F7FA]">
                {p.title}
              </h3>
              <p className="mt-1 text-xs text-[#9AA5B8]">{p.summary}</p>
            </Link>
          ))}
        </div>

        {/* App Download Funnel Card */}
        <div className="mt-8 rounded-2xl border border-[#FFB800]/50 bg-[#161B24] p-6 text-center">
          <h3 className="text-lg font-extrabold text-[#FFB800]">
            🔒 बाक़ी सभी 1,220+ PDFs, 211 Mind Maps और OMR Quiz ऐप में अनलॉक करें!
          </h3>
          <p className="mt-2 text-xs text-[#9AA5B8]">
            वेबसाइट पर केवल सैंपल प्रीव्यू उपलब्ध है। पूरा सिलेबस, AI Doubt Solver और
            Pomodoro Timer के लिए आधिकारिक ऐप डाउनलोड करें।
          </p>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-xl bg-[#FFB800] px-6 py-3 text-sm font-extrabold text-[#0D0F14]"
          >
            Download on Google Play →
          </a>
        </div>
      </section>
    </div>
  );
}
