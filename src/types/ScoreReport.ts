export type AssessmentLevel = 'excellent' | 'good' | 'fair' | 'lack' | null;

export interface GeneralAssessment {
  readingComprehension: AssessmentLevel;
  grammar: AssessmentLevel;
  vocabulary: AssessmentLevel;
  listening: AssessmentLevel;
  kanji: AssessmentLevel;
  average: AssessmentLevel;
}

export interface FinalTestScores {
  languageKnowledge: string; // e.g., "70 / 100"
  listening: string; // e.g., "59 / 63"
  totalScore: string; // e.g., "129 / 163"
}

export interface ScoreReportData {
  name: string;
  idNumber: string;
  dateOfBirth: string;
  className: string;
  coursePeriod: string;
  attendance: string;
  result: 'Passed' | 'Failed';
  generalAssessment: GeneralAssessment;
  finalTestScores: FinalTestScores;
  impression: string;
  instructorName: string;
}

export const defaultScoreReportData: ScoreReportData = {
  name: '',
  idNumber: '',
  dateOfBirth: '',
  className: 'JLPT N4 Preparation',
  coursePeriod: '6 months (48 academic hours)',
  attendance: '',
  result: 'Passed',
  generalAssessment: {
    readingComprehension: null,
    grammar: null,
    vocabulary: null,
    listening: null,
    kanji: null,
    average: null,
  },
  finalTestScores: {
    languageKnowledge: '',
    listening: '',
    totalScore: '',
  },
  impression: '',
  instructorName: '',
};
