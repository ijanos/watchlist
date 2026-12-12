import { weekdays } from '../../data/calendar';
import { movies } from '../../data/movies';

export async function GET() {
 return new Response(JSON.stringify(weekdays(movies)));
}
