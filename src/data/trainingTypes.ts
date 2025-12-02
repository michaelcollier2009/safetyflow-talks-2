export type SafetyFocus =
  | 'OSHA_CONSTRUCTION'
  | 'OSHA_GENERAL_INDUSTRY'
  | 'MSHA'
  | 'HSE'
  | 'OHS'
  | 'OTHER';

export interface TrainingOpeningStory {
  heading: string;
  caseTitle: string;
  body: string;
  lesson: string;
}

export interface TrainingSectionTable {
  headers: string[];
  rows: string[][];
}

export interface TrainingSection {
  id: string;
  title: string;
  body?: string;
  bullets?: string[];
  table?: TrainingSectionTable;
}

export interface TrainingTemplate {
  id: string;
  focus: SafetyFocus;
  shortTitle: string;
  fullTitle: string;
  purpose: string;
  openingStory: TrainingOpeningStory;
  keyFactsAndReferences: string[];
  sections: TrainingSection[];
  crewDiscussion: string[];
  tags?: string[];
}

export const FOCUS_LABEL: Record<SafetyFocus, string> = {
  OSHA_CONSTRUCTION: 'OSHA Construction',
  OSHA_GENERAL_INDUSTRY: 'OSHA General Industry',
  MSHA: 'MSHA Mining',
  HSE: 'HSE (UK / EU)',
  OHS: 'OHS (Canada / AUS)',
  OTHER: 'General Safety',
};
