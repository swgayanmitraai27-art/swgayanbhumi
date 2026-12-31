import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllPapers, PLAY_STORE_URL } from '@/lib/data';

export async function generateStaticParams() {
  const papers = await getAllPapers();
  // Pre-build top 80 high-priority pages; remaining pages render dynamically via ISR
  return papers.slice(0, 80).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const papers = await getAllPapers();
  const paper = papers.find((p) => p.slug === slug);
  if (!paper) return { title: 'UP Board Paper Not Found' };

  const title = `UP Board Class ${paper.class} ${paper.subject} ${paper.year} Paper PDF — ${paper.title}`;
  const description = `Download ${paper.title} (UP Board Class ${paper.class} ${paper.subject} ${paper.year}). Includes syllabus summary, exam pattern, FAQs & full PDF in SW Gyan Bhumi app.`;

  return {
    title,
    description,
    alternates: { canonical: `/paper/${paper.slug}` },
    openGraph: { title, description, type: 'article' },
  };
}

export default async function PaperDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const papers = await getAllPapers();
  const paper = papers.find((p) => p.slug === slug);
  if (!paper) notFound();

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `UP Board Class ${paper.class} ${paper.subject} ${paper.year} PDF kaise download karein?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'SW Gyan Bhumi Android App Google Play Store se download karein aur bina kisi rukawat ke sabhi 2015–2026 PYQs, 2027 Model Papers aur Notes PDF padhein.',
        },
      },
      {
        '@type': 'Question',
        name: `UP Board 2027 Class ${paper.class} exam pattern kya hai?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Class 10th mein 20 marks OMR MCQs aur 50 marks descriptive hota hai; Class 12th Science mein 70 marks written + 30 marks practical hota hai.',
        },
      },
    ],
  };

  return (
    <article className="space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="rounded-2xl border border-[#262F40] bg-[#161B24] p-6">
        <span className="rounded bg-[#FFB800]/15 px-3 py-1 text-xs font-extrabold text-[#FFB800]">
          Class {paper.class} • {paper.subject} • {paper.year}
        </span>
        <h1 className="mt-4 text-2xl font-extrabold md:text-3xl">
          {paper.title}
        </h1>
        <p className="mt-2 text-sm text-[#9AA5B8]">{paper.summary}</p>

        {/* Locked PDF Funnel CTA */}
        <div className="mt-6 rounded-xl border border-[#FFB800]/50 bg-[#12161F] p-5 text-center">
          <p className="text-sm font-extrabold text-[#FFB800]">
            🔒 Complete PDF, Solutions, Mind Maps &amp; 50 MCQs/Chapter Quiz App mein Unlock karein
          </p>
          <p className="mt-1 text-xs text-[#9AA5B8]">
            Website par sirf summary preview diya gaya hai. Full PDF padhne ke liye SW Gyan Bhumi App install karein.
          </p>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-xl bg-[#FFB800] px-6 py-3 text-sm font-extrabold text-[#0D0F14]"
          >
            📲 Open Full PDF in SW Gyan Bhumi App
          </a>
        </div>
      </div>

      {/* 250+ Word SEO Syllabus & Pattern Content */}
      <section className="space-y-3 rounded-2xl border border-[#262F40] bg-[#161B24] p-6 text-sm leading-relaxed text-[#9AA5B8]">
        <h2 className="text-lg font-extrabold text-[#F5F7FA]">
          UP Board Class {paper.class} {paper.subject} ({paper.year}) — Syllabus &amp; Exam Pattern
        </h2>
        <p>
          यूपी बोर्ड परीक्षा 2027 (UPMSP) की तैयारी कर रहे कक्षा {paper.class} के छात्रों के लिए{' '}
          <strong className="text-[#F5F7FA]">{paper.title}</strong> एक बेहद महत्वपूर्ण संसाधन है।
          पिछले वर्षों (2015–2026) के बोर्ड प्रश्न-पत्रों का अभ्यास करने से परीक्षा का पैटर्न,
          अंक-विभाजन (Marking Scheme) और बार-बार पूछे जाने वाले महत्वपूर्ण प्रश्न समझ में आते हैं।
        </p>
        <p>
          SW Gyan Bhumi (Founder &amp; CEO: <strong className="text-[#F5F7FA]">Aditya Maurya</strong>)
          पर आपको केवल प्रश्न-पत्र ही नहीं, बल्कि हर चैप्टर के Zoomable SVG Mind Maps, Full Deep Notes,
          10-Min Short Revision Notes, और 25-25 प्रश्नों के इंटरैक्टिव OMR क्विज़ पैक भी मिलते हैं।
        </p>
      </section>
    </article>
  );
}
