'use client';

import { TableConfig } from '@/types/wizard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface Step1BrandingProps {
  config: TableConfig;
  updateConfig: (updates: Partial<TableConfig>) => void;
  onNext: () => void;
}

export function Step1Branding({ config, updateConfig, onNext }: Step1BrandingProps) {
  const handleLogoUpload = (position: 'left' | 'center', file: File | null) => {
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        updateConfig({
          logos: {
            ...config.logos,
            [position]: dataUrl
          }
        });
      };
      reader.readAsDataURL(file);
    } else {
      updateConfig({
        logos: {
          ...config.logos,
          [position]: undefined
        }
      });
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Branding & Signature</CardTitle>
          <CardDescription>
            Set up your document branding and signature. The GUVI logo is always displayed at the top-right.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="leftLogo">Left Logo (Optional)</Label>
              <Input
                id="leftLogo"
                type="file"
                accept="image/*"
                onChange={(e) => handleLogoUpload('left', e.target.files?.[0] || null)}
                className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              {config.logos.left && (
                <div className="mt-2 p-2 bg-gray-50 rounded border">
                  <img src={config.logos.left} alt="Left logo preview" className="h-12 object-contain" />
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="centerLogo">Center Logo (Optional)</Label>
              <Input
                id="centerLogo"
                type="file"
                accept="image/*"
                onChange={(e) => handleLogoUpload('center', e.target.files?.[0] || null)}
                className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              {config.logos.center && (
                <div className="mt-2 p-2 bg-gray-50 rounded border">
                  <img src={config.logos.center} alt="Center logo preview" className="h-12 object-contain" />
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Document Title</Label>
            <Input
              id="title"
              value={config.title}
              onChange={(e) => updateConfig({ title: e.target.value })}
              placeholder="Enter document title"
              className="text-lg"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="footerSignature">Footer Signature</Label>
            <Input
              id="footerSignature"
              value={config.footerSignature}
              onChange={(e) => updateConfig({ footerSignature: e.target.value })}
              placeholder="Prepared by Training Team"
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={onNext} className="px-8">
          Next: Table Setup
        </Button>
      </div>
    </div>
  );
}