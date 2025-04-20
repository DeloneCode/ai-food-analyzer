import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AnalysisResult } from "@/types";

interface AnalysisResultsProps {
  results: AnalysisResult;
  onNewAnalysis: () => void;
}

export default function AnalysisResults({ results, onNewAnalysis }: AnalysisResultsProps) {
  return (
    <div className="mb-8">
      <Card className="shadow-sm">
        <CardContent className="p-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Analysis Results</h2>
              <div className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
                AI Analyzed
              </div>
            </div>
            
            {/* Primary Item */}
            <div>
              <h3 className="mb-2 font-medium text-slate-700">Primary Item</h3>
              <div className="rounded-md bg-slate-50 p-4">
                <div className="text-sm">
                  {results.primaryItem}
                </div>
              </div>
            </div>
            
            {/* Toppings */}
            <div>
              <h3 className="mb-2 font-medium text-slate-700">Toppings</h3>
              <div className="rounded-md bg-slate-50 p-4">
                {results.toppings && results.toppings.length > 0 ? (
                  <ul className="ml-5 list-disc space-y-1 text-sm">
                    {results.toppings.map((topping, index) => (
                      <li key={`topping-${index}`}>{topping}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-slate-500">No toppings detected</p>
                )}
              </div>
            </div>
            
            {/* Garnishes */}
            <div>
              <h3 className="mb-2 font-medium text-slate-700">Garnishes</h3>
              <div className="rounded-md bg-slate-50 p-4">
                {results.garnishes && results.garnishes.length > 0 ? (
                  <ul className="ml-5 list-disc space-y-1 text-sm">
                    {results.garnishes.map((garnish, index) => (
                      <li key={`garnish-${index}`}>{garnish}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-slate-500">No garnishes detected</p>
                )}
              </div>
            </div>
            
            {/* Actions */}
            <div className="flex justify-end space-x-3">
              <Button 
                variant="outline" 
                onClick={onNewAnalysis} 
                className="inline-flex items-center"
              >
                New Analysis
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
