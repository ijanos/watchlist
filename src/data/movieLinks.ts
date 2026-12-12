export function movieLinks(imdbID: string) {
 return {
  IMDb: `https://www.imdb.com/title/${imdbID}/`,
  Letterboxd: `https://letterboxd.com/imdb/${imdbID}/`,
  TMDB: `https://www.themoviedb.org/redirect?external_source=imdb_id&external_id=${imdbID}`,
 };
}
