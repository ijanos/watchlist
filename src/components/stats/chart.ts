export interface ChartData {
 label: string;
 data: { x: string; y?: string; count: number; detail?: string }[];
 columns?: number;
 rows?: string[];
}
