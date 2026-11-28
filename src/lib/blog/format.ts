import { getDictionary } from '@/i18n';
import type { PostMeta } from './posts';

const dateFormat = new Intl.DateTimeFormat('pl-PL', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatPostDate(date: string | null): string {
  if (!date) return getDictionary().blog.noDate;
  return dateFormat.format(new Date(`${date}T00:00:00Z`));
}

export function formatReadingTime(post: Pick<PostMeta, 'readingMinutes'>): string {
  return getDictionary().blog.readingTime.replace('{n}', String(post.readingMinutes));
}
