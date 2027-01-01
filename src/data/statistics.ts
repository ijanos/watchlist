import type { Movie } from './movies';

const MS_PER_WEEK = 7 * 24 * 60 * 60 * 1000;

const toWeekStart = (ds: string): string => {
 const date = new Date(`${ds}T00:00:00Z`);
 const day = date.getUTCDay();
 const daysSinceMonday = (day + 6) % 7;

 date.setUTCDate(date.getUTCDate() - daysSinceMonday);

 return date.toISOString().split('T')[0];
};

export function weeklyStreakExpiresAt(end: string) {
 return Date.parse(toWeekStart(end)) + 2 * MS_PER_WEEK;
}

export function rankedWeeklyStreaks(movies: readonly Movie[]) {
 const dates = movies.flatMap(m => (m.watched ? [m.watched] : [])).sort();
 const streaks: { weeks: number; start: string; end: string }[] = [];
 let previousWeek = -Infinity;

 for (const date of dates) {
  const week = Date.parse(toWeekStart(date));
  const current = streaks.at(-1);
  if (!current || week - previousWeek > MS_PER_WEEK) {
   streaks.push({ weeks: 1, start: date, end: date });
  } else {
   if (week !== previousWeek) current.weeks++;
   current.end = date;
  }
  previousWeek = week;
 }

 return streaks.sort((a, b) => b.weeks - a.weeks);
}

export function summary(movies: readonly Movie[]) {
 const minutes = movies.reduce((sum, m) => sum + m.runtime, 0);
 const hours = minutes / 60;
 const streak = rankedWeeklyStreaks(movies)[0]?.weeks ?? 0;
 return {
  hours,
  days: Math.floor(hours / 24),
  remainingHours: Math.floor(hours) % 24,
  remainingMinutes: minutes % 60,
  streak,
 };
}

export function rankedDirectors(counts: ReadonlyMap<string, number>) {
 return Array.from(counts).sort(([, a], [, b]) => b - a);
}

export function getGenreStatistics(movies: readonly Movie[]): [string, number][] {
 const totalMovies = movies.length;
 const genreCounts = new Map<string, number>();

 for (const movie of movies) {
  for (const genre of movie.genres) {
   genreCounts.set(genre, (genreCounts.get(genre) ?? 0) + 1);
  }
 }

 return Array.from(genreCounts.entries())
  .map(([genre, count]): [string, number] => [genre, Math.round((count / totalMovies) * 1000) / 10])
  .sort((a, b) => b[1] - a[1]);
}

function median(values: number[]) {
 if (!values.length) return 0;
 const sorted = [...values].sort((a, b) => a - b);
 const mid = Math.floor(sorted.length / 2);
 return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

export function filmAge(movies: readonly Movie[]) {
 const byYear = new Map<number, number[]>();
 const ages: number[] = [];
 for (const movie of movies) {
  if (!movie.watched) continue;
  const year = Number(movie.watched.slice(0, 4));
  const age = year - movie.releaseYear;
  const group = byYear.get(year) ?? [];
  group.push(age);
  byYear.set(year, group);
  ages.push(age);
 }

 const years = Array.from(byYear, ([year, group]) => ({
  year,
  size: group.length,
  medianAge: median(group),
  counts: [0, 4, 9, 19, Infinity].map(
   (max, i, limits) => group.filter(age => age > (limits[i - 1] ?? -Infinity) && age <= max).length,
  ),
 })).sort((a, b) => b.year - a.year);
 return {
  years,
  size: ages.length,
  medianAge: median(ages),
  sameYear: ages.filter(age => age === 0).length,
 };
}
