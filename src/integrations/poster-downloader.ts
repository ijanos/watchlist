import { existsSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';

import type { AstroIntegration } from 'astro';
import omdbkey from '../../res/omdbkey.js';
import watchlist from '../../src/data/watchlist.json';

import type { Movie } from '../data/movies.ts';

// I'd prefer to have this functionality part of the Poster component
// but Vite/Astro couldn't import the newly created files.

async function downloadPoster(imdbid: string, path: string) {
 const response = await fetch(`https://www.omdbapi.com/?i=${imdbid}&apikey=${omdbkey}`);
 if (!response.ok) {
  throw new Error(`OMDb lookup failed for ${imdbid} (HTTP ${response.status})`);
 }
 const movie = await response.json();
 const posterURL = movie.Poster;

 if (!posterURL || posterURL === 'N/A') {
  return false;
 }

 console.log(`Downloading poster for ${imdbid}`);
 const posterResponse = await fetch(posterURL);
 if (!posterResponse.ok) {
  throw new Error(`Poster download failed for ${imdbid} (HTTP ${posterResponse.status})`);
 }
 const buffer = Buffer.from(await posterResponse.arrayBuffer());
 await writeFile(path, buffer, { flush: true });
 return true;
}

async function checkPosters(watchlist: Array<Movie>) {
 await Promise.all(
  watchlist.map(async movie => {
   const posterImagePath = `posters/${movie.imdbID}.jpg`;
   if (!existsSync(posterImagePath)) {
    if (!(await downloadPoster(movie.imdbID, posterImagePath))) {
     throw new Error(`Couldn't download poster for ${movie.imdbID}`);
    }
   }
  }),
 );
}

export default function posterIntegration(): AstroIntegration {
 return {
  name: 'poster-downloader',
  hooks: {
   'astro:config:setup': async () => {
    await checkPosters(watchlist as Array<Movie>);
   },
  },
 };
}
