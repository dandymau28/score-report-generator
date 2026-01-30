'use client';

import { forwardRef } from 'react';
import { ScoreReportData, AssessmentLevel, isN3OrAbove } from '@/types/ScoreReport';

interface ScoreReportPreviewProps {
  data: ScoreReportData;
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

// Use hex colors instead of Tailwind classes to avoid html2canvas lab() color parsing issues
const colors = {
  white: '#ffffff',
  black: '#000000',
  gray100: '#f3f4f6',
  gray50: '#f9fafb',
};

const ScoreReportPreview = forwardRef<HTMLDivElement, ScoreReportPreviewProps>(
  ({ data }, ref) => {
    const renderCheckMark = (
      category: keyof ScoreReportData['generalAssessment'],
      level: AssessmentLevel
    ) => {
      return data.generalAssessment[category] === level ? (
        <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>✓</span>
      ) : null;
    };

    const cellStyle = {
      border: `1px solid ${colors.black}`,
      padding: '4px 8px',
    };

    const headerCellStyle = {
      ...cellStyle,
      backgroundColor: colors.gray100,
    };

    const bodyCellStyle = {
      ...cellStyle,
      backgroundColor: colors.gray50,
    };

    return (
      <div
        ref={ref}
        style={{
          width: '210mm',
          minHeight: '297mm',
          fontFamily: 'Arial, "MS Gothic", sans-serif',
          padding: '32px',
          backgroundColor: colors.white,
          color: colors.black,
        }}
      >
        {/* Header with Logos */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px',
          }}
        >
          {/* Left Logo */}
          <div style={{ width: '80px' }}>
            <img
              src="/yayasan.png"
              alt="Yayasan Logo"
              style={{ width: '100%', height: 'auto' }}
            />
          </div>

          {/* Center - Organization Info */}
          <div style={{ textAlign: 'center', flex: 1, padding: '0 16px' }}>
            <div style={{ fontSize: '1rem', fontWeight: 'bold' }}>
              YAYASAN EDUKASI PELITA BANGSA
            </div>
            <div style={{ fontSize: '1.125rem', fontWeight: 'bold' }}>
              NORTHERN LIGHTS EDUCATION CENTER
            </div>
            <div style={{ fontSize: '0.625rem', marginTop: '4px', lineHeight: '1.3' }}>
              DBS Bank Tower, Lt. 8, Unit 804, Jl. Prof. DR. Satrio No.Kav 3-5, RT.3/RW.4,
              Kuningan, Karet Kuningan, Kecamatan Setiabudi, Kota Jakarta Selatan,
              Daerah Khusus Ibukota Jakarta 12940
            </div>
            <div style={{ fontSize: '0.625rem' }}>
              Phone: 021-2527160, Website: www.NLEC.co.id
            </div>
          </div>

          {/* Right Logo */}
          <div style={{ width: '80px' }}>
            <img
              src="/nlec.png"
              alt="NLEC Logo"
              style={{ width: '100%', height: 'auto' }}
            />
          </div>
        </div>

        {/* Divider Line */}
        <div
          style={{
            borderBottom: `2px solid ${colors.black}`,
            marginBottom: '16px',
          }}
        />

        {/* Report Title */}
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>成績表　Score Report</h1>
        </div>

        {/* Basic Information Table */}
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            border: `2px solid ${colors.black}`,
            marginBottom: '16px',
            fontSize: '0.875rem',
          }}
        >
          <tbody>
            {/* Row 1: Name */}
            <tr>
              <td style={{ ...headerCellStyle, width: '96px' }}>
                <div style={{ fontWeight: 'bold' }}>名前</div>
                <div style={{ fontSize: '0.75rem' }}>Name</div>
              </td>
              <td style={cellStyle} colSpan={3}>
                {data.name}
              </td>
            </tr>

            {/* Row 2: ID Number */}
            <tr>
              <td style={headerCellStyle}>
                <div style={{ fontWeight: 'bold' }}>ID番号</div>
                <div style={{ fontSize: '0.75rem' }}>ID Number</div>
              </td>
              <td style={cellStyle} colSpan={3}>
                {data.idNumber}
              </td>
            </tr>

            {/* Row 3: Date of Birth */}
            <tr>
              <td style={headerCellStyle}>
                <div style={{ fontWeight: 'bold' }}>生年月日</div>
                <div style={{ fontSize: '0.75rem' }}>Date of Birth (y/m/d)</div>
              </td>
              <td style={cellStyle} colSpan={3}>
                {data.dateOfBirth}
              </td>
            </tr>

            {/* Row 4: Class */}
            <tr>
              <td style={headerCellStyle}>
                <div style={{ fontWeight: 'bold' }}>クラス</div>
                <div style={{ fontSize: '0.75rem' }}>Class</div>
              </td>
              <td style={cellStyle} colSpan={3}>
                {data.className}
              </td>
            </tr>

            {/* Row 5: Course Period */}
            <tr>
              <td style={headerCellStyle}>
                <div style={{ fontWeight: 'bold' }}>学習期間</div>
                <div style={{ fontSize: '0.75rem' }}>Course Period</div>
              </td>
              <td style={cellStyle} colSpan={3}>
                {data.coursePeriod}
              </td>
            </tr>

            {/* Row 6: Attendance and Result */}
            <tr>
              <td style={headerCellStyle}>
                <div style={{ fontWeight: 'bold' }}>出席率</div>
                <div style={{ fontSize: '0.75rem' }}>Attendance</div>
              </td>
              <td style={{ ...cellStyle, width: '128px' }}>{data.attendance}</td>
              <td style={{ ...headerCellStyle, width: '96px' }}>
                <div style={{ fontWeight: 'bold' }}>結果</div>
                <div style={{ fontSize: '0.75rem' }}>Result</div>
              </td>
              <td style={{ ...cellStyle, fontWeight: 'bold' }}>{data.result}</td>
            </tr>
          </tbody>
        </table>

        {/* General Assessment Section */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ fontWeight: 'bold', marginBottom: '8px', fontSize: '0.875rem' }}>
            学習の観点　General Assessment
          </div>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              border: `2px solid ${colors.black}`,
              fontSize: '0.875rem',
            }}
          >
            <thead>
              <tr>
                <th style={headerCellStyle}></th>
                {assessmentLevels.map((level) => (
                  <th
                    key={level.value}
                    style={{ ...headerCellStyle, textAlign: 'center', width: '80px' }}
                  >
                    <div style={{ fontWeight: 'bold' }}>{level.labelJp}</div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 'normal' }}>
                      {level.labelEn}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {assessmentCategories.map((category) => (
                <tr key={category.key}>
                  <td style={bodyCellStyle}>
                    <div style={{ fontWeight: 'bold' }}>{category.labelJp}</div>
                    <div style={{ fontSize: '0.75rem' }}>{category.labelEn}</div>
                  </td>
                  {assessmentLevels.map((level) => (
                    <td key={level.value} style={{ ...cellStyle, textAlign: 'center' }}>
                      {renderCheckMark(
                        category.key as keyof ScoreReportData['generalAssessment'],
                        level.value
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Final Test Section */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ fontWeight: 'bold', marginBottom: '8px', fontSize: '0.875rem' }}>
            最終試験　Final Test
          </div>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              border: `2px solid ${colors.black}`,
              fontSize: '0.875rem',
            }}
          >
            <thead>
              <tr>
                <th style={{ ...headerCellStyle, textAlign: 'left' }} colSpan={isN3OrAbove(data.jlptLevel) ? 3 : 2}>
                  <div>得点区分別得点</div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 'normal' }}>
                    Scores by Scoring Section
                  </div>
                </th>
                <th style={{ ...headerCellStyle, textAlign: 'center', width: '128px' }}>
                  <div>総合得点</div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 'normal' }}>Total Score</div>
                </th>
              </tr>
            </thead>
            <tbody>
              {isN3OrAbove(data.jlptLevel) ? (
                /* N3, N2, N1 Format - 3 columns */
                <>
                  <tr>
                    <td style={bodyCellStyle}>
                      <div style={{ fontWeight: 'bold', fontSize: '0.75rem' }}>
                        言語知識（文字・語彙）
                      </div>
                      <div style={{ fontSize: '0.75rem' }}>
                        Language Knowledge
                      </div>
                    </td>
                    <td style={bodyCellStyle}>
                      <div style={{ fontWeight: 'bold', fontSize: '0.75rem' }}>
                        読解・文法
                      </div>
                      <div style={{ fontSize: '0.75rem' }}>
                        Reading ・ Grammar
                      </div>
                    </td>
                    <td style={bodyCellStyle}>
                      <div style={{ fontWeight: 'bold', fontSize: '0.75rem' }}>聴解</div>
                      <div style={{ fontSize: '0.75rem' }}>Listening</div>
                    </td>
                    <td style={{ ...cellStyle, textAlign: 'center' }} rowSpan={2}>
                      <span style={{ fontSize: '1.125rem', fontWeight: 'bold' }}>
                        {data.finalTestScores.totalScore}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ ...cellStyle, textAlign: 'center', fontWeight: 'bold', padding: '8px' }}>
                      {data.finalTestScores.languageKnowledge}
                    </td>
                    <td style={{ ...cellStyle, textAlign: 'center', fontWeight: 'bold', padding: '8px' }}>
                      {data.finalTestScores.readingGrammar}
                    </td>
                    <td style={{ ...cellStyle, textAlign: 'center', fontWeight: 'bold', padding: '8px' }}>
                      {data.finalTestScores.listening}
                    </td>
                  </tr>
                </>
              ) : (
                /* N5, N4 Format - 2 columns */
                <>
                  <tr>
                    <td style={{ ...bodyCellStyle, width: '50%' }}>
                      <div style={{ fontWeight: 'bold', fontSize: '0.75rem' }}>
                        言語知識（文字・語彙・文法）・読解
                      </div>
                      <div style={{ fontSize: '0.75rem' }}>
                        Language Knowledge (Vocabulary/Grammar)
                      </div>
                      <div style={{ fontSize: '0.75rem' }}>▪ Reading</div>
                    </td>
                    <td style={{ ...bodyCellStyle, width: '96px' }}>
                      <div style={{ fontWeight: 'bold', fontSize: '0.75rem' }}>聴解</div>
                      <div style={{ fontSize: '0.75rem' }}>Listening</div>
                    </td>
                    <td style={{ ...cellStyle, textAlign: 'center' }} rowSpan={2}>
                      <span style={{ fontSize: '1.125rem', fontWeight: 'bold' }}>
                        {data.finalTestScores.totalScore}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ ...cellStyle, textAlign: 'center', fontWeight: 'bold', padding: '8px' }}>
                      {data.finalTestScores.languageKnowledge}
                    </td>
                    <td style={{ ...cellStyle, textAlign: 'center', fontWeight: 'bold', padding: '8px' }}>
                      {data.finalTestScores.listening}
                    </td>
                  </tr>
                </>
              )}
            </tbody>
          </table>
        </div>

        {/* Impression and Signature Section - Side by Side */}
        <div style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
          {/* Impression Section - 2/3 width */}
          <div style={{ flex: 2, display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontWeight: 'bold', marginBottom: '8px', fontSize: '0.875rem' }}>
              所感　Impression :
            </div>
            <div
              style={{
                border: `2px solid ${colors.black}`,
                padding: '12px',
                fontSize: '0.875rem',
                whiteSpace: 'pre-wrap',
                flex: 1,
                minHeight: '120px',
              }}
            >
              {data.impression}
            </div>
          </div>

          {/* Signature Section - 1/3 width */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontWeight: 'bold', marginBottom: '8px', fontSize: '0.875rem', textAlign: 'center' }}>
              担当講師　Course Instructor
            </div>
            <div
              style={{
                border: `2px solid ${colors.black}`,
                flex: 1,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                paddingBottom: '12px',
                minHeight: '120px',
              }}
            >
              {data.instructorName}
            </div>
          </div>
        </div>
      </div>
    );
  }
);

ScoreReportPreview.displayName = 'ScoreReportPreview';

export default ScoreReportPreview;
