import { directorCounts } from '../data/movies.ts';

import { rankedDirectors } from '../data/statistics';

const directorsArray = rankedDirectors(directorCounts);

const directors = directorsArray.map(([name, movies]) => {
 return {
  name: name,
  n: movies,
 };
});

export async function GET() {
 return new Response(JSON.stringify(directors));
}
