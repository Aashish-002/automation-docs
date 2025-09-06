export type MockPoint = { 
  afterDay: number; 
  label: string; 
};

export type DayRow = { 
  dayLabel: string; 
  topics: string; 
  subtopicsHtml: string; 
  duration: string; 
};

export type TableConfig = {
  title: string;
  headers: [string, string, string, string, string];
  days: DayRow[];
  mocks: MockPoint[];
  footerSignature: string;
  logos: { 
    left?: string; 
    center?: string; 
    rightFixed: string; 
  };
};

export type WizardStep = {
  id: number;
  title: string;
  description: string;
};