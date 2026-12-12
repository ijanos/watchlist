import type { Movie } from './movies';

type Films = readonly Movie[];

function dates(movies: Films) {
 return movies.flatMap(m => (m.watched ? [m.watched] : []));
}

export function weeks(movies: Films) {
 return getWeekCounts(dates(movies));
}

export function watchYears(movies: Films) {
 const counts = new Map<string, number>();
 for (const date of dates(movies)) {
  const year = date.slice(0, 4);
  counts.set(year, (counts.get(year) ?? 0) + 1);
 }
 return Array.from(counts, ([year, count]) => ({ year, count }));
}

function weekdayTotals(movies: Films) {
 const totals = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(
  day => ({ day, count: 0, minutes: 0 }),
 );
 for (const m of movies) {
  if (!m.watched) continue;
  const row = totals[(new Date(m.watched).getUTCDay() + 6) % 7];
  row.count++;
  row.minutes += m.runtime;
 }
 return totals;
}
export function weekdays(movies: Films) {
 return weekdayTotals(movies).map(({ day, count }) => ({ day, count }));
}
export function weekdayHours(movies: Films) {
 return weekdayTotals(movies).map(({ day, minutes }) => ({ day, hours: minutes / 60 }));
}

export function daysOfYear(movies: Films) {
 const counts = new Map<string, number>();
 for (const date of dates(movies)) {
  const key = date.slice(5);
  counts.set(key, (counts.get(key) ?? 0) + 1);
 }
 return Array.from(counts, ([key, count]) => {
  const [month, day] = key.split('-').map(Number);
  return { month: month - 1, day, count };
 });
}

export function releaseYears(watchlist: Films) {
 const yearCounter = new Map<number, number>();
 watchlist
  .map(m => m.releaseYear)
  .forEach(year => {
   const n = yearCounter.get(year) ?? 0;
   yearCounter.set(year, n + 1);
  });

 const maxyear = Math.max(...yearCounter.keys());
 const minyear = Math.min(...yearCounter.keys());

 return Array.from({ length: maxyear - minyear + 1 }, (_, i) => {
  const y = minyear + i;
  return {
   year: y,
   count: yearCounter.get(y) ?? 0,
  };
 });
}
interface WeekCount {
 year: number;
 week: number;
 count: number;
}

function getWeekCounts(dateStrings: string[]): WeekCount[] {
 const counterMap = new Map<string, WeekCount>();

 dateStrings.forEach(dateStr => {
  try {
   const { year, week } = getISOWeekData(dateStr);
   const key = `${year}-${week}`;

   const existing = counterMap.get(key) || 0;

   if (existing) {
    existing.count += 1;
   } else {
    counterMap.set(key, { year, week, count: 1 });
   }
  } catch {
   throw new Error('Invalid Date');
  }
 });

 return Array.from(counterMap.values());
}

function getISOWeekData(dateString: string): { year: number; week: number } {
 const date = new Date(dateString);
 if (Number.isNaN(date.getTime())) throw new Error('Invalid Date');

 const dayNum = date.getUTCDay() || 7;
 date.setUTCDate(date.getUTCDate() + 4 - dayNum);
 const isoYear = date.getUTCFullYear();
 const yearStart = new Date(Date.UTC(isoYear, 0, 1));
 const weekNo = Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);

 return { year: isoYear, week: weekNo };
}
