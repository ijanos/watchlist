import { releaseYears } from '../../data/calendar';
import { movies } from '../../data/movies';

export async function GET() {
 return new Response(JSON.stringify(releaseYears(movies)));
}
