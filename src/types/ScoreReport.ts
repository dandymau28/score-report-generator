export type AssessmentLevel = 'excellent' | 'good' | 'fair' | 'lack' | null;

export type JLPTLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1';

export interface GeneralAssessment {
  readingComprehension: AssessmentLevel;
  grammar: AssessmentLevel;
  vocabulary: AssessmentLevel;
  listening: AssessmentLevel;
  kanji: AssessmentLevel;
  average: AssessmentLevel;
}

// For N5, N4: 2 columns (languageKnowledge + listening)
// For N3, N2, N1: 3 columns (languageKnowledge + readingGrammar + listening)
export interface FinalTestScores {
  languageKnowledge: string; // 言語知識（文字・語彙・文法）・読解 for N5,N4 OR 言語知識（文字・語彙） for N3+
  readingGrammar: string; // 読解・文法 - Only used for N3, N2, N1
  listening: string; // 聴解
  totalScore: string; // 総合得点
}

export interface ScoreReportData {
  name: string;
  idNumber: string;
  dateOfBirth: string;
  jlptLevel: JLPTLevel;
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
  jlptLevel: 'N4',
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
    readingGrammar: '',
    listening: '',
    totalScore: '',
  },
  impression: '',
  instructorName: '',
};

// Helper to check if level is N3 or above
export const isN3OrAbove = (level: JLPTLevel): boolean => {
  return level === 'N3' || level === 'N2' || level === 'N1';
};
