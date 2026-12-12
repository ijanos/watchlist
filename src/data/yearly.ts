import type { Movie } from './movies';

function leaders(entries: [string, number][]) {
 return entries
  .filter(([, n]) => n === entries[0][1])
  .map(([name]) => name)
  .join(', ');
}

function counts(values: string[]) {
 const totals = new Map<string, number>();
 for (const value of values) totals.set(value, (totals.get(value) ?? 0) + 1);
 return [...totals].sort((a, b) => b[1] - a[1]);
}

export const hours = (minutes: number) => (minutes / 60).toFixed(1);
export const days = (minutes: number) => (minutes / 1440).toFixed(1);
const percent = (n: number, total: number) => Math.round((100 * n) / total);
export function yearlyStatistics(movies: readonly Movie[]) {
 const groups = new Map<string, Movie[]>();
 let undated = 0;
 for (const movie of movies) {
  if (!movie.watched) {
   undated += movie.runtime;
   continue;
  }
  const year = movie.watched.slice(0, 4);
  const films = groups.get(year) ?? [];
  films.push(movie);
  groups.set(year, films);
 }

 let cumulative = 0;
 const years = [...groups]
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([year, films]) => {
   const minutes = films.reduce((sum, m) => sum + m.runtime, 0);
   cumulative += minutes;
   const sorted = [...films].sort((a, b) => a.runtime - b.runtime);
   const n = films.length;
   const median = (sorted[Math.floor((n - 1) / 2)].runtime + sorted[Math.floor(n / 2)].runtime) / 2;
   const genres = counts(films.flatMap(m => m.genres));
   const months = counts(
    films.map(m =>
     new Date(m.watched as string).toLocaleString('en', { month: 'long', timeZone: 'UTC' }),
    ),
   );
   return {
    year,
    films,
    minutes,
    cumulative,
    median,
    genres,
    months,
    topGenres: leaders(genres),
    busiestMonths: leaders(months),
    runtimeCounts: [90, 120, 150, Infinity].map(
     (max, i, limits) =>
      films.filter(m => m.runtime >= (limits[i - 1] ?? 0) && m.runtime < max).length,
    ),
    underTwoHours: percent(films.filter(m => m.runtime < 120).length, n),
    shortest: sorted[0],
    longest: sorted[n - 1],
   };
  });
 const recent = [...years].reverse();
 const genres = counts(years.flatMap(y => y.films.flatMap(m => m.genres)));

 const trends = genres.map(([genre]) => ({
  genre,
  cells: recent.map(y => {
   const count = y.genres.find(([name]) => name === genre)?.[1] ?? 0;
   return { count, share: percent(count, y.films.length), size: y.films.length };
  }),
 }));
 return { trends, years, recent, cumulative, undated, total: cumulative + undated };
}
