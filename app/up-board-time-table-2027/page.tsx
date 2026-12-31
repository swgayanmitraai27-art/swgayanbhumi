import type { Metadata } from 'next';
import { getTimetable, PLAY_STORE_URL } from '@/lib/data';

export const metadata: Metadata = {
  title: 'UP Board Time Table 2027 (Class 10th & Class 12th Science)',
  description:
    'UP Board Exam 2027 Date Sheet (5 Feb – 24 Feb 2027) for Class 10th and Class 12th Science Stream. Download SW Gyan Bhumi App for live countdown.',
};

export default async function TimetablePage() {
  const rows = await getTimetable();
  const c10 = rows.filter((r) => r.class === '10');
  const c12 = rows.filter((r) => r.class === '12');

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[#262F40] bg-[#161B24] p-6">
        <h1 className="text-2xl font-extrabold md:text-3xl">
          UP Board Exam Time Table 2027 (5 Feb – 24 Feb 2027)
        </h1>
        <p className="mt-2 text-sm text-[#9AA5B8]">
          Class 10th (Morning Shift 08:30 AM – 11:45 AM) &amp; Class 12th Science (Evening Shift 02:00 PM – 05:15 PM)
        </p>
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block rounded-xl bg-[#FFB800] px-5 py-2.5 text-xs font-extrabold text-[#0D0F14]"
        >
          📲 Get Live Countdown &amp; Study Reminders in App
        </a>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#FFB800]">Class 10th Date Sheet 2027</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {c10.map((r, i) => (
            <div key={i} className="rounded-xl border border-[#262F40] bg-[#161B24] p-4">
              <div className="text-xs font-extrabold text-[#00E5FF]">
                {r.date} ({r.day}) • {r.shift}
              </div>
              <div className="mt-1 text-sm font-bold text-[#F5F7FA]">{r.subject}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#00E5FF]">Class 12th Science Date Sheet 2027</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {c12.map((r, i) => (
            <div key={i} className="rounded-xl border border-[#262F40] bg-[#161B24] p-4">
              <div className="text-xs font-extrabold text-[#FFB800]">
                {r.date} ({r.day}) • {r.shift}
              </div>
              <div className="mt-1 text-sm font-bold text-[#F5F7FA]">{r.subject}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
