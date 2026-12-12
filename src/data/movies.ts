import watchlist from './watchlist.json';

interface Movie {
 englishTitle: string;
 originalTitle?: string;
 watched?: string;
 director: string[];
 imdbID: string;
 index: number;
 releaseYear: number;
 releaseDate: string;
 runtime: number;
 ageCertification: string;
 genres: string[];
 country?: string[];
 language?: string[];
}

const compareWatchdate = (movieA: Movie, movieB: Movie) => {
 const movieAdate = movieA.watched || movieA.releaseDate;
 const movieBdate = movieB.watched || movieB.releaseDate;
 return movieAdate.localeCompare(movieBdate);
};

const imdbIDs = watchlist.map(m => m.imdbID);
const imdbIDSet = new Set(imdbIDs);
if (imdbIDs.length !== imdbIDSet.size) {
 throw Error('Duplicate imdb ids are found in the watchlist');
}

const indexedWatchlist: Movie[] = watchlist.map((movie, index) => ({
 ...movie,
 index: index,
}));

function isValidDate(value: string): boolean {
 if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

 // JavaScript can roll impossible days into the next month.
 const date = new Date(value);
 return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

watchlist.forEach(movie => {
 if (!isValidDate(movie.releaseDate)) {
  throw Error(`Invalid release date string:\n ${JSON.stringify(movie)}`);
 }
 if (movie.watched && !isValidDate(movie.watched)) {
  throw Error(`Invalid watched date string:\n ${JSON.stringify(movie)}`);
 }
 // Turns out I watched some movies before the US release date
 // if (movie.watched && movie.watched < movie.releaseDate) {
 //     throw Error(`Watched  before release:\n ${JSON.stringify(movie)}`);
 // }
});

function countDirectors(list: Movie[]): Map<string, number> {
 const counter = new Map<string, number>();
 list
  .flatMap(m => m.director)
  .forEach(d => {
   counter.set(d, (counter.get(d) ?? 0) + 1);
  });
 return counter;
}

function searchIndex(movie: Movie): string {
 return `${movie.englishTitle} ${movie.director.join(' ')} ${movie.originalTitle ?? ''}`.toLowerCase();
}

export const movies: Movie[] = indexedWatchlist.sort(compareWatchdate).reverse();
export const directorCounts: Map<string, number> = countDirectors(movies);
export type { Movie };
export { searchIndex };
