export type TimePeriod = '7d' | '30d' | '90d' | 'all';

export function getDateDaysAgo(days: number): Date {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
}

export function getDaysForPeriod(period: TimePeriod): number {
  switch (period) {
    case '7d': return 7;
    case '30d': return 30;
    case '90d': return 90;
    case 'all': return 365;
    default: return 7;
  }
}

export function filterPostsByPeriod<T extends { fecha: string }>(posts: T[], period: TimePeriod): T[] {
  if (period === 'all') return posts;
  
  const days = getDaysForPeriod(period);
  const cutoffDate = getDateDaysAgo(days);
  
  return posts.filter(post => {
    const postDate = new Date(post.fecha);
    return postDate >= cutoffDate;
  });
}

export function getPeriodLabel(period: TimePeriod): string {
  switch (period) {
    case '7d': return 'últimos 7 días';
    case '30d': return 'últimos 30 días';
    case '90d': return 'últimos 90 días';
    case 'all': return 'todo el tiempo';
    default: return 'últimos 7 días';
  }
}
