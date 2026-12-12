export interface ChartData {
 label: string;
 data: { x: string; y?: string; count: number; detail?: string }[];
 columns?: number;
 rows?: string[];
}

import * as Plot from '@observablehq/plot';

export function responsivePlot(element: HTMLElement, options: (width: number) => Plot.PlotOptions) {
 let previous = 0;
 const observer = new ResizeObserver(() => {
  const width = element.clientWidth;
  if (!width || width === previous) return;
  previous = width;
  element.replaceChildren(
   Plot.plot({
    width,
    style: { background: 'transparent', fontSize: '12px', fontFamily: 'inherit' },
    ...options(width),
   }),
  );
 });
 observer.observe(element);
}

export interface DistributionData {
 label: string;
 bands: { label: string; color: string }[];
 headings: string[];
 rows: { year: string | number; counts: number[]; values: (string | number)[] }[];
}
