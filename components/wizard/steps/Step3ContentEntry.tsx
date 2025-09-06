'use client';

import { TableConfig, DayRow } from '@/types/wizard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RichTextEditor } from '../RichTextEditor';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface Step3ContentEntryProps {
  config: TableConfig;
  updateConfig: (updates: Partial<TableConfig>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function Step3ContentEntry({ config, updateConfig, onNext, onBack }: Step3ContentEntryProps) {
  const [numDays, setNumDays] = useState(config.days.length || 5);
  const [expandedDays, setExpandedDays] = useState<Set<number>>(new Set([0]));

  const initializeDays = (count: number) => {
    const newDays: DayRow[] = Array.from({ length: count }, (_, index) => {
      const existingDay = config.days[index];
      return existingDay || {
        dayLabel: `Day ${index + 1}`,
        topics: '',
        subtopicsHtml: '',
        duration: ''
      };
    });
    updateConfig({ days: newDays });
  };

  const updateDay = (index: number, updates: Partial<DayRow>) => {
    const newDays = [...config.days];
    newDays[index] = { ...newDays[index], ...updates };
    updateConfig({ days: newDays });
  };

  const toggleDayExpansion = (index: number) => {
    const newExpanded = new Set(expandedDays);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedDays(newExpanded);
  };

  const handleNumDaysChange = (count: number) => {
    setNumDays(count);
    initializeDays(count);
  };

  // Initialize days if not already done
  if (config.days.length !== numDays) {
    initializeDays(numDays);
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Content Entry</CardTitle>
          <CardDescription>
            Define the number of training days and enter the content for each day.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="numDays">Number of Training Days</Label>
            <Input
              id="numDays"
              type="number"
              min="1"
              max="30"
              value={numDays}
              onChange={(e) => handleNumDaysChange(parseInt(e.target.value) || 1)}
              className="w-32"
            />
          </div>

          <div className="space-y-4">
            {config.days.map((day, index) => (
              <Card key={index} className="border-l-4 border-l-blue-500">
                <CardHeader 
                  className="cursor-pointer"
                  onClick={() => toggleDayExpansion(index)}
                >
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{day.dayLabel}</CardTitle>
                    {expandedDays.has(index) ? (
                      <ChevronUp className="h-5 w-5" />
                    ) : (
                      <ChevronDown className="h-5 w-5" />
                    )}
                  </div>
                </CardHeader>
                
                {expandedDays.has(index) && (
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`dayLabel-${index}`}>Day Label</Label>
                        <Input
                          id={`dayLabel-${index}`}
                          value={day.dayLabel}
                          onChange={(e) => updateDay(index, { dayLabel: e.target.value })}
                          placeholder={`Day ${index + 1}`}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor={`duration-${index}`}>Duration</Label>
                        <Input
                          id={`duration-${index}`}
                          value={day.duration}
                          onChange={(e) => updateDay(index, { duration: e.target.value })}
                          placeholder="e.g., 4 hrs"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`topics-${index}`}>Topics</Label>
                      <Input
                        id={`topics-${index}`}
                        value={day.topics}
                        onChange={(e) => updateDay(index, { topics: e.target.value })}
                        placeholder="Enter main topics for this day"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`subtopics-${index}`}>Detailed Subtopics</Label>
                      <RichTextEditor
                        content={day.subtopicsHtml}
                        onChange={(content) => updateDay(index, { subtopicsHtml: content })}
                        placeholder="Enter detailed subtopics with formatting..."
                      />
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onNext} className="px-8">
          Next: Preview
        </Button>
      </div>
    </div>
  );
}