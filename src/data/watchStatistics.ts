import { movies } from './movies';
import { yearlyStatistics } from './yearly';

export const { trends, years, recent, cumulative, undated, total } = yearlyStatistics(movies);
