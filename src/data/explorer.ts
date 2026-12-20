import { getImage } from 'astro:assets';
import { searchIndex, movies as watchlist } from './movies.ts';

const movies = await Promise.all(
 watchlist.map(async m => {
  const optimizedImg = await getImage({
   src: import(`../../posters/${m.imdbID}.jpg`),
   width: 42,
  });

  return {
   poster: optimizedImg.src,
   title: m.englishTitle,
   director: m.director.join(', '),
   search: searchIndex(m),
   imdbID: m.imdbID,
   runtime: m.runtime,
   watched: m.watched ?? '',
   decade: `${Math.floor(m.releaseYear / 10) * 10}s`,
   release: m.releaseYear,
   watchyear: m.watched?.slice(0, 4) || 'No watch date',
  };
 }),
);

export const explorerJson = JSON.stringify(movies);
const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(explorerJson));
export const explorerHash = Array.from(new Uint8Array(digest, 0, 12), byte =>
 byte.toString(16).padStart(2, '0'),
).join('');

export function explorerResponse() {
 return new Response(explorerJson, { headers: { 'Content-Type': 'application/json' } });
}
