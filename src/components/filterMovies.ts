export function filterMovies(rows: HTMLElement[], value: string): number {
 const search = value.trim().toLowerCase();
 let count = 0;
 for (const row of rows) {
  const hidden = !row.dataset.search?.includes(search);
  if (row.hidden !== hidden) {
   row.hidden = hidden;
  }
  if (!hidden) count++;
 }
 return count;
}
