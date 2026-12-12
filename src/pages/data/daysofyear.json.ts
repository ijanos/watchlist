import { daysOfYear } from '../../data/calendar';
import { movies } from '../../data/movies';

export async function GET() {
 return new Response(JSON.stringify(daysOfYear(movies)), {
  headers: { 'Content-Type': 'application/json' },
 });
}
