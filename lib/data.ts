export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.swgayanbhumi.app';

export const VPS_BASE = 'https://vps.swgayanbhumi.in/gyanbhumi';

export interface PaperItem {
  id: string;
  class: '10' | '12';
  subject: string;
  year: number;
  category: string;
  title: string;
  summary: string;
  pdfUrl?: string;
  slug: string;
}

export interface TimetableRow {
  class: '10' | '12';
  date: string;
  day: string;
  shift: string;
  subject: string;
}

export function toSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export async function getAllPapers(): Promise<PaperItem[]> {
  try {
    const res = await fetch(`${VPS_BASE}/papers.json`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const raw = (await res.json()) as Array<Record<string, unknown>>;
    const seenSlugs = new Set<string>();
    return raw.map((item) => {
      const id = String(item.id ?? '');
      const title = String(item.title ?? id);
      const cls = String(item.class ?? '10') === '12' ? '12' : '10';
      const subject = String(item.subject ?? 'General');
      const year = Number(item.year ?? 2027);
      const baseSlug = toSlug(`up-board-class-${cls}-${subject}-${year}`);
      let slug = baseSlug;
      if (seenSlugs.has(slug)) {
        const shortSuffix = toSlug(id).split('-').slice(-2).join('-');
        slug = `${baseSlug}-${shortSuffix}`;
        if (seenSlugs.has(slug)) slug = `${baseSlug}-${toSlug(id)}`;
      }
      seenSlugs.add(slug);
      return {
        id,
        class: cls,
        subject,
        year,
        category: String(item.category ?? 'pyq'),
        title,
        summary: String(item.summary ?? ''),
        pdfUrl: item.pdfUrl ? String(item.pdfUrl) : undefined,
        slug,
      };
    });
  } catch {
    return [];
  }
}

export async function getTimetable(): Promise<TimetableRow[]> {
  try {
    const res = await fetch(`${VPS_BASE}/timetable_2027.json`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    return (await res.json()) as TimetableRow[];
  } catch {
    return [];
  }
}
