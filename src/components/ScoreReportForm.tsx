'use client';

import { ScoreReportData, AssessmentLevel, JLPTLevel, isN3OrAbove } from '@/types/ScoreReport';

interface ScoreReportFormProps {
  data: ScoreReportData;
  onChange: (data: ScoreReportData) => void;
}

const assessmentCategories = [
  { key: 'readingComprehension', labelJp: '読解', labelEn: 'Reading Comprehension' },
  { key: 'grammar', labelJp: '文法', labelEn: 'Grammar' },
  { key: 'vocabulary', labelJp: '言葉', labelEn: 'Vocabulary' },
  { key: 'listening', labelJp: '聴解', labelEn: 'Listening' },
  { key: 'kanji', labelJp: '漢字', labelEn: 'Kanji' },
  { key: 'average', labelJp: '平均', labelEn: 'Average' },
] as const;

const assessmentLevels: { value: AssessmentLevel; labelJp: string; labelEn: string }[] = [
  { value: 'excellent', labelJp: '優', labelEn: 'Excellent' },
  { value: 'good', labelJp: '良', labelEn: 'Good' },
  { value: 'fair', labelJp: '可', labelEn: 'Fair' },
  { value: 'lack', labelJp: '不可', labelEn: 'Lack' },
];

const jlptLevels: JLPTLevel[] = ['N5', 'N4', 'N3', 'N2', 'N1'];

export default function ScoreReportForm({ data, onChange }: ScoreReportFormProps) {
  const updateField = <K extends keyof ScoreReportData>(
    field: K,
    value: ScoreReportData[K]
  ) => {
    onChange({ ...data, [field]: value });
  };

  const updateAssessment = (
    category: keyof ScoreReportData['generalAssessment'],
    value: AssessmentLevel
  ) => {
    onChange({
      ...data,
      generalAssessment: {
        ...data.generalAssessment,
        [category]: data.generalAssessment[category] === value ? null : value,
      },
    });
  };

  const updateFinalScore = (
    field: keyof ScoreReportData['finalTestScores'],
    value: string
  ) => {
    onChange({
      ...data,
      finalTestScores: {
        ...data.finalTestScores,
        [field]: value,
      },
    });
  };

  const handleJLPTLevelChange = (level: JLPTLevel) => {
    onChange({
      ...data,
      jlptLevel: level,
      className: `JLPT ${level} Preparation`,
    });
  };

  const isN3Plus = isN3OrAbove(data.jlptLevel);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-6 text-gray-800">Score Report Input</h2>

      <div className="space-y-4">
        {/* JLPT Level Selection */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            JLPT Level
          </label>
          <div className="flex gap-2">
            {jlptLevels.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => handleJLPTLevelChange(level)}
                className={`px-4 py-2 rounded-md font-medium transition-all ${
                  data.jlptLevel === level
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {isN3Plus
              ? 'N3/N2/N1: Final Test has 3 score columns'
              : 'N5/N4: Final Test has 2 score columns'}
          </p>
        </div>

        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name (名前)
            </label>
            <input
              type="text"
              value={data.name}
              onChange={(e) => updateField('name', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter student name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              ID Number (ID番号)
            </label>
            <input
              type="text"
              value={data.idNumber}
              onChange={(e) => updateField('idNumber', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., JKT-01162"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date of Birth (生年月日)
            </label>
            <input
              type="text"
              value={data.dateOfBirth}
              onChange={(e) => updateField('dateOfBirth', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., 2001 September 25"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Class (クラス)
            </label>
            <input
              type="text"
              value={data.className}
              onChange={(e) => updateField('className', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., JLPT N4 Preparation"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Course Period (学習期間)
            </label>
            <input
              type="text"
              value={data.coursePeriod}
              onChange={(e) => updateField('coursePeriod', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., 6 months (48 academic hours)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Attendance (出席率)
            </label>
            <input
              type="text"
              value={data.attendance}
              onChange={(e) => updateField('attendance', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., 95%"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Result (結果)
            </label>
            <select
              value={data.result}
              onChange={(e) => updateField('result', e.target.value as 'Passed' | 'Failed')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Passed">Passed</option>
              <option value="Failed">Failed</option>
            </select>
          </div>
        </div>

        {/* General Assessment */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            General Assessment (学習の観点)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-3 py-2 text-left">Category</th>
                  {assessmentLevels.map((level) => (
                    <th key={level.value} className="border border-gray-300 px-3 py-2 text-center">
                      <div>{level.labelJp}</div>
                      <div className="text-xs font-normal">{level.labelEn}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {assessmentCategories.map((category) => (
                  <tr key={category.key}>
                    <td className="border border-gray-300 px-3 py-2">
                      <div className="font-medium">{category.labelJp}</div>
                      <div className="text-xs text-gray-600">{category.labelEn}</div>
                    </td>
                    {assessmentLevels.map((level) => (
                      <td
                        key={level.value}
                        className="border border-gray-300 px-3 py-2 text-center"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            updateAssessment(
                              category.key as keyof ScoreReportData['generalAssessment'],
                              level.value
                            )
                          }
                          className={`w-8 h-8 rounded-full border-2 transition-all ${
                            data.generalAssessment[
                              category.key as keyof ScoreReportData['generalAssessment']
                            ] === level.value
                              ? 'bg-blue-500 border-blue-500 text-white'
                              : 'border-gray-300 hover:border-blue-400'
                          }`}
                        >
                          {data.generalAssessment[
                            category.key as keyof ScoreReportData['generalAssessment']
                          ] === level.value && '✓'}
                        </button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Final Test Scores */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Final Test Scores (最終試験)
          </h3>
          <div className={`grid grid-cols-1 gap-4 ${isN3Plus ? 'md:grid-cols-4' : 'md:grid-cols-3'}`}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {isN3Plus ? 'Language Knowledge' : 'Language Knowledge & Reading'}
                <span className="block text-xs text-gray-500">
                  {isN3Plus ? '言語知識（文字・語彙）' : '言語知識（文字・語彙・文法）・読解'}
                </span>
              </label>
              <input
                type="text"
                value={data.finalTestScores.languageKnowledge}
                onChange={(e) => updateFinalScore('languageKnowledge', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 70 / 100"
              />
            </div>

            {isN3Plus && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Reading & Grammar
                  <span className="block text-xs text-gray-500">
                    読解・文法
                  </span>
                </label>
                <input
                  type="text"
                  value={data.finalTestScores.readingGrammar}
                  onChange={(e) => updateFinalScore('readingGrammar', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., 50 / 60"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Listening (聴解)
              </label>
              <input
                type="text"
                value={data.finalTestScores.listening}
                onChange={(e) => updateFinalScore('listening', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 59 / 63"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Total Score (総合得点)
              </label>
              <input
                type="text"
                value={data.finalTestScores.totalScore}
                onChange={(e) => updateFinalScore('totalScore', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 129 / 163"
              />
            </div>
          </div>
        </div>

        {/* Impression */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Impression (所感)
          </label>
          <textarea
            value={data.impression}
            onChange={(e) => updateField('impression', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter instructor's impression..."
          />
        </div>

        {/* Instructor */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Course Instructor (担当講師)
          </label>
          <input
            type="text"
            value={data.instructorName}
            onChange={(e) => updateField('instructorName', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter instructor name"
          />
        </div>
      </div>
    </div>
  );
}
