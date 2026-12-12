import { getImage } from 'astro:assets';
import { searchIndex, movies as watchlist } from '../data/movies.ts';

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

export async function GET() {
 return new Response(JSON.stringify(movies));
}
