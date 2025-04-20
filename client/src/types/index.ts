export interface AnalysisResult {
  primaryItem: string;
  toppings: string[];
  garnishes: string[];
}

export interface ErrorState {
  hasError: boolean;
  message: string;
}
