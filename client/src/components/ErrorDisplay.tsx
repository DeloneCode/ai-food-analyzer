import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

interface ErrorDisplayProps {
  message: string;
  onDismiss: () => void;
}

export default function ErrorDisplay({ message, onDismiss }: ErrorDisplayProps) {
  const isApiQuotaError = message.includes("OpenAI API quota exceeded");
  
  return (
    <div className="mb-8">
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 shadow-sm">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">Error</h3>
            <div className="mt-2 text-sm text-red-700">
              <p>{message}</p>
              
              {isApiQuotaError && (
                <div className="mt-2 text-xs text-gray-600">
                  <p>Your OpenAI API key has run out of credits or doesn't have access to this model. You can:</p>
                  <ul className="list-disc ml-5 mt-1 space-y-1">
                    <li>Check your billing status on the OpenAI website</li>
                    <li>Add payment method to your OpenAI account</li>
                    <li>Create a new API key with proper permissions</li>
                  </ul>
                  <a 
                    href="https://platform.openai.com/account/billing" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center text-blue-600 hover:text-blue-800"
                  >
                    Visit OpenAI Billing
                    <ExternalLink className="ml-1 h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
            
            <div className="mt-4 flex space-x-3">
              <Button 
                variant="outline"
                onClick={onDismiss}
                className="rounded-md bg-red-50 px-2 py-1.5 text-sm font-medium text-red-800 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-red-50"
              >
                Dismiss
              </Button>
              
              {isApiQuotaError && (
                <a 
                  href="https://help.openai.com/en/articles/6891831-api-error-handling" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Button variant="link" className="text-sm text-blue-600 hover:text-blue-800">
                    Help
                  </Button>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
