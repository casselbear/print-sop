
export interface ChecklistItem {
  id: string;
  text: string;
  required: boolean;
  subItems?: ChecklistItem[];
  sizes?: ('small' | 'medium' | 'large')[];
}

export interface Subsection {
  id: string;
  title?: string;
  sizes?: ('small' | 'medium' | 'large')[];
  checklist: ChecklistItem[];
}

export interface SOPStep {
  id: string;
  order: number;
  title: string;
  description: string;
  descriptions?: {
    small?: string;
    medium?: string;
    large?: string;
  };
  sizes: ('small' | 'medium' | 'large')[];
  subsections: Subsection[];
  tips?: string[];
  tipsBySize?: {
    small?: string[];
    medium?: string[];
    large?: string[];
  };
}

export type DocumentSize = 'small' | 'medium' | 'large';

export interface CompletionState {
  [size: string]: {
    [stepId: string]: {
      [checkId: string]: boolean;
    };
  };
}
