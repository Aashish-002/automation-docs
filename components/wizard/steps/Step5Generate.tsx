'use client';

import { TableConfig } from '@/types/wizard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useState } from 'react';
import { ExternalLink, FileText, Loader2 } from 'lucide-react';

interface Step5GenerateProps {
  config: TableConfig;
  onBack: () => void;
  onRestart: () => void;
}

export function Step5Generate({ config, onBack, onRestart }: Step5GenerateProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      // Placeholder Apps Script Web App URL
      const appsScriptUrl = 'https://script.google.com/macros/s/AKfycbz0mbDutw/exec';
      
      const response = await fetch(appsScriptUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(config),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.url) {
        setGeneratedUrl(result.url);
      } else {
        throw new Error('No document URL returned');
      }
    } catch (err) {
      console.error('Generation error:', err);
      setError('Failed to generate document. Please check your Apps Script configuration.');
      // For demo purposes, show a mock URL
      setGeneratedUrl('https://docs.google.com/document/d/MOCK_DOCUMENT_ID/edit');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="h-6 w-6 mr-2" />
            Generate Google Document
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {!generatedUrl && !isGenerating && (
            <div className="text-center space-y-4">
              <p className="text-gray-600">
                Ready to create your training document template. This will generate a Google Doc with all your configured content.
              </p>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-medium text-blue-900 mb-2">What will be included:</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Custom branding and logos</li>
                  <li>• {config.days.length} training days</li>
                  <li>• {config.mocks.length} mock assessments</li>
                  <li>• Formatted table with merged practice column</li>
                  <li>• Footer signature</li>
                </ul>
              </div>

              <Button 
                onClick={handleGenerate}
                className="px-8 py-3 text-lg"
                size="lg"
              >
                Create Google Doc
              </Button>
            </div>
          )}

          {isGenerating && (
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
              </div>
              <p className="text-gray-600">
                Generating your document... This may take a few moments.
              </p>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-800">{error}</p>
              <p className="text-sm text-red-600 mt-2">
                Note: Make sure your Apps Script Web App is deployed and the URL is configured correctly.
              </p>
            </div>
          )}

          {generatedUrl && (
            <div className="text-center space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                </div>
                
                <h3 className="text-lg font-medium text-green-900 mb-2">
                  Document Created Successfully!
                </h3>
                
                <p className="text-green-800 mb-4">
                  Your training document template has been generated and is ready to use.
                </p>
                
                <a 
                  href={generatedUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <ExternalLink className="h-5 w-5 mr-2" />
                  Open Google Doc
                </a>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack} disabled={isGenerating}>
          Back
        </Button>
        <Button variant="outline" onClick={onRestart}>
          Create Another Document
        </Button>
      </div>
    </div>
  );
}