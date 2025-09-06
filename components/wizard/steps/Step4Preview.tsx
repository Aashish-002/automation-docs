'use client';

import { TableConfig, DayRow, MockPoint } from '@/types/wizard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

interface Step4PreviewProps {
  config: TableConfig;
  onNext: () => void;
  onBack: () => void;
}

type TableRow = {
  type: 'day' | 'mock';
  dayData?: DayRow;
  mockData?: MockPoint;
  dayIndex?: number;
};

export function Step4Preview({ config, onNext, onBack }: Step4PreviewProps) {
  // Create the table rows with mocks inserted at appropriate positions
  const createTableRows = (): TableRow[] => {
    const rows: TableRow[] = [];
    
    config.days.forEach((day, index) => {
      rows.push({
        type: 'day',
        dayData: day,
        dayIndex: index
      });

      // Check if there's a mock after this day
      const mock = config.mocks.find(m => m.afterDay === index + 1);
      if (mock) {
        rows.push({
          type: 'mock',
          mockData: mock
        });
      }
    });

    return rows;
  };

  const tableRows = createTableRows();
  const totalDayRows = config.days.length;
  const hasMocks = config.mocks.length > 0;

  const getPracticeRowSpan = (): number => {
    if (!hasMocks) {
      return totalDayRows;
    }
    // When there are mocks, practice spans across all rows (days + mocks)
    return tableRows.length;
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Document Preview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Header with logos */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-4">
              {config.logos.left && (
                <img src={config.logos.left} alt="Left logo" className="h-12 object-contain" />
              )}
              {config.logos.center && (
                <img src={config.logos.center} alt="Center logo" className="h-12 object-contain" />
              )}
            </div>
            <Image src="/guvi.png" alt="GUVI Logo" width={120} height={40} className="object-contain" />
          </div>

          {/* Title */}
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900">{config.title}</h2>
          </div>

          {/* Table Preview */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  {config.headers.map((header, index) => (
                    <th key={index} className="border border-gray-300 p-3 text-left font-semibold">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, rowIndex) => {
                  if (row.type === 'mock') {
                    return (
                      <tr key={`mock-${rowIndex}`} className="bg-yellow-50">
                        <td
                          colSpan={5}
                          className="border border-gray-300 p-4 text-center font-medium text-yellow-800"
                        >
                          {row.mockData?.label}
                        </td>
                      </tr>
                    );
                  }

                  const isFirstDayRow = rowIndex === 0 || tableRows[rowIndex - 1].type === 'mock';
                  
                  return (
                    <tr key={`day-${row.dayIndex}`} className="hover:bg-gray-50">
                      <td className="border border-gray-300 p-3">
                        {row.dayData?.dayLabel}
                      </td>
                      <td className="border border-gray-300 p-3">
                        {row.dayData?.topics}
                      </td>
                      <td className="border border-gray-300 p-3">
                        <div 
                          dangerouslySetInnerHTML={{ __html: row.dayData?.subtopicsHtml || '' }}
                          className="prose prose-sm max-w-none"
                        />
                      </td>
                      <td className="border border-gray-300 p-3">
                        {row.dayData?.duration}
                      </td>
                      {isFirstDayRow && (
                        <td
                          rowSpan={getPracticeRowSpan()}
                          className="border border-gray-300 p-3 text-center bg-blue-50 font-medium text-blue-800 align-middle"
                        >
                          Practice
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="text-center text-sm text-gray-600 p-4 bg-gray-50 rounded-lg">
            {config.footerSignature}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onNext} className="px-8">
          Generate Document
        </Button>
      </div>
    </div>
  );
}