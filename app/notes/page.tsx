import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllPapers, PLAY_STORE_URL } from '@/lib/data';

export const metadata: Metadata = {
  title: 'UP Board Class 10 & 12 Chapterwise Full & Short Notes PDF',
  description:
    'Browse all UP Board Class 10 & Class 12 Science chapter-wise Full Notes and 10-Min Short Notes. Open full PDFs in SW Gyan Bhumi App.',
};

export default async function NotesIndexPage() {
  const papers = await getAllPapers();
  const notes = papers.filter((p) => p.category === 'notes');

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#262F40] bg-[#161B24] p-6">
        <h1 className="text-2xl font-extrabold md:text-3xl">
          UP Board Chapterwise Full &amp; 10-Min Short Notes ({notes.length} Chapters)
        </h1>
        <p className="mt-2 text-sm text-[#CBD5E1]">
          Class 10th &amp; Class 12th Science के सभी चैप्टर्स के नोट्स। पूरा PDF देखने के लिए
          SW Gyan Bhumi App डाउनलोड करें।
        </p>
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block rounded-xl bg-[#FFB800] px-5 py-2.5 text-xs font-extrabold text-[#0D0F14]"
        >
          📲 Open All Notes in App
        </a>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {notes.slice(0, 60).map((n) => (
          <Link
            key={n.id}
            href={`/paper/${n.slug}`}
            className="rounded-xl border border-[#262F40] bg-[#161B24] p-4 transition hover:border-[#FFB800]"
          >
            <div className="text-xs font-bold text-[#00E5FF]">
              Class {n.class} • {n.subject}
            </div>
            <div className="mt-1 text-sm font-extrabold text-[#F5F7FA]">{n.title}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
