import { weeks } from '../../data/calendar';
import { movies } from '../../data/movies';

export async function GET() {
 return new Response(JSON.stringify(weeks(movies)), {
  headers: { 'Content-Type': 'application/json' },
 });
}
