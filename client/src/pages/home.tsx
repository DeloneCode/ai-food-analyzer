import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

import ImageUploader from "@/components/ImageUploader";
import ImagePreview from "@/components/ImagePreview";
import LoadingState from "@/components/LoadingState";
import AnalysisResults from "@/components/AnalysisResults";
import ErrorDisplay from "@/components/ErrorDisplay";
import { AnalysisResult, ErrorState } from "@/types";

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewURL, setPreviewURL] = useState<string | null>(null);
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<ErrorState>({ hasError: false, message: "" });
  const { toast } = useToast();

  const analyzeImageMutation = useMutation({
    mutationFn: async (base64Image: string) => {
      const response = await apiRequest("POST", "/api/analyze", { image: base64Image });
      return response.json();
    },
    onSuccess: (data: AnalysisResult) => {
      setResults(data);
    },
    onError: (err: Error) => {
      setError({
        hasError: true,
        message: err.message || "There was an error analyzing the image. Please try again."
      });
    }
  });

  const handleFileSelect = (file: File) => {
    // Reset previous results and errors
    setResults(null);
    setError({ hasError: false, message: "" });
    
    // Set the selected file and create preview URL
    setSelectedFile(file);
    const fileURL = URL.createObjectURL(file);
    setPreviewURL(fileURL);
  };

  const handleRemoveImage = () => {
    setSelectedFile(null);
    if (previewURL) {
      URL.revokeObjectURL(previewURL);
      setPreviewURL(null);
    }
  };

  const handleAnalyzeImage = async () => {
    if (!selectedFile) {
      setError({ 
        hasError: true, 
        message: "No image selected. Please upload an image." 
      });
      return;
    }

    try {
      const reader = new FileReader();
      reader.onloadend = () => {
        // Extract base64 data (remove prefix like "data:image/jpeg;base64,")
        const base64Result = reader.result as string;
        const base64Data = base64Result.split(",")[1];
        analyzeImageMutation.mutate(base64Data);
      };
      reader.readAsDataURL(selectedFile);
    } catch (err) {
      setError({
        hasError: true,
        message: "Failed to process the image. Please try again."
      });
    }
  };

  const handleNewAnalysis = () => {
    setSelectedFile(null);
    setResults(null);
    if (previewURL) {
      URL.revokeObjectURL(previewURL);
      setPreviewURL(null);
    }
  };

  const handleDismissError = () => {
    setError({ hasError: false, message: "" });
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight">AI-Powered Ingredient Identifier</h1>
        <p className="mt-2 text-slate-600">Upload a food image to identify ingredients, toppings, and garnishes</p>
      </header>

      {/* Main Content */}
      <main>
        {!selectedFile && !analyzeImageMutation.isPending && !results && (
          <ImageUploader onFileSelect={handleFileSelect} />
        )}
        
        {selectedFile && previewURL && !analyzeImageMutation.isPending && !results && (
          <ImagePreview 
            imageUrl={previewURL} 
            onRemove={handleRemoveImage} 
            onAnalyze={handleAnalyzeImage} 
          />
        )}
        
        {analyzeImageMutation.isPending && (
          <LoadingState />
        )}
        
        {results && (
          <AnalysisResults 
            results={results} 
            onNewAnalysis={handleNewAnalysis} 
          />
        )}
        
        {error.hasError && (
          <ErrorDisplay 
            message={error.message} 
            onDismiss={handleDismissError} 
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-8 text-center text-sm text-slate-500">
        <p>© {new Date().getFullYear()} AI-Powered Ingredient Identifier. All rights reserved.</p>
      </footer>
    </div>
  );
}
