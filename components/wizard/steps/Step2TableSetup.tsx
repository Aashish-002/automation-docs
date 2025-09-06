'use client';

import { TableConfig, MockPoint } from '@/types/wizard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useState } from 'react';
import { Trash2, Plus } from 'lucide-react';

interface Step2TableSetupProps {
  config: TableConfig;
  updateConfig: (updates: Partial<TableConfig>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function Step2TableSetup({ config, updateConfig, onNext, onBack }: Step2TableSetupProps) {
  const [includeMocks, setIncludeMocks] = useState<string>(config.mocks.length > 0 ? 'yes' : 'no');
  const [tempMocks, setTempMocks] = useState<MockPoint[]>(config.mocks);

  const updateHeader = (index: number, value: string) => {
    const newHeaders = [...config.headers] as [string, string, string, string, string];
    newHeaders[index] = value;
    updateConfig({ headers: newHeaders });
  };

  const addMock = () => {
    const newMock: MockPoint = {
      afterDay: 1,
      label: `Mock Assessment - ${tempMocks.length + 1}`
    };
    setTempMocks([...tempMocks, newMock]);
  };

  const updateMock = (index: number, updates: Partial<MockPoint>) => {
    const newMocks = [...tempMocks];
    newMocks[index] = { ...newMocks[index], ...updates };
    setTempMocks(newMocks);
  };

  const removeMock = (index: number) => {
    const newMocks = tempMocks.filter((_, i) => i !== index);
    setTempMocks(newMocks);
  };

  const handleNext = () => {
    updateConfig({ 
      mocks: includeMocks === 'yes' ? tempMocks : [] 
    });
    onNext();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Table Configuration</CardTitle>
          <CardDescription>
            Set up your table headers and configure mock assessments.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Column Headers</h3>
            <div className="grid grid-cols-1 gap-4">
              {config.headers.map((header, index) => (
                <div key={index} className="space-y-2">
                  <Label htmlFor={`header-${index}`}>Column {index + 1}</Label>
                  <Input
                    id={`header-${index}`}
                    value={header}
                    onChange={(e) => updateHeader(index, e.target.value)}
                    placeholder={`Header ${index + 1}`}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium">Mock Assessments</h3>
            <RadioGroup value={includeMocks} onValueChange={setIncludeMocks}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="no" id="no-mocks" />
                <Label htmlFor="no-mocks">No Mock Tests</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="yes" id="yes-mocks" />
                <Label htmlFor="yes-mocks">Include Mock Tests</Label>
              </div>
            </RadioGroup>

            {includeMocks === 'yes' && (
              <div className="space-y-4">
                {tempMocks.map((mock, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 border rounded-lg">
                    <div className="flex-1">
                      <Label htmlFor={`mock-day-${index}`}>After Day</Label>
                      <Input
                        id={`mock-day-${index}`}
                        type="number"
                        min="1"
                        value={mock.afterDay}
                        onChange={(e) => updateMock(index, { afterDay: parseInt(e.target.value) || 1 })}
                        className="w-20"
                      />
                    </div>
                    <div className="flex-1">
                      <Label htmlFor={`mock-label-${index}`}>Label</Label>
                      <Input
                        id={`mock-label-${index}`}
                        value={mock.label}
                        onChange={(e) => updateMock(index, { label: e.target.value })}
                        placeholder="Mock Assessment - 1"
                      />
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeMock(index)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                
                <Button
                  variant="outline"
                  onClick={addMock}
                  className="w-full"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Mock Assessment
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button onClick={handleNext} className="px-8">
          Next: Content Entry
        </Button>
      </div>
    </div>
  );
}