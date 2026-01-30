'use client';

import { useState, useRef } from 'react';
import ScoreReportForm from '@/components/ScoreReportForm';
import ScoreReportPreview from '@/components/ScoreReportPreview';
import { ScoreReportData, defaultScoreReportData } from '@/types/ScoreReport';
import { exportToPdf } from '@/utils/pdfExport';

export default function Home() {
  const [reportData, setReportData] = useState<ScoreReportData>(defaultScoreReportData);
  const [isExporting, setIsExporting] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  const handleExportPdf = async () => {
    if (!reportRef.current) return;

    setIsExporting(true);
    try {
      const filename = reportData.name
        ? `score-report-${reportData.name.replace(/\s+/g, '-')}.pdf`
        : 'score-report.pdf';
      await exportToPdf(reportRef.current, filename);
    } catch (error) {
      console.error('Error exporting PDF:', error);
      alert('Failed to export PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hidden element for PDF export (unscaled) */}
      <div
        style={{
          position: 'absolute',
          left: '-9999px',
          top: 0,
        }}
      >
        <ScoreReportPreview ref={reportRef} data={reportData} />
      </div>

      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">
              Score Report Generator
            </h1>
            <button
              onClick={handleExportPdf}
              disabled={isExporting}
              className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              {isExporting ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Exporting...
                </>
              ) : (
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Export to PDF
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Form Section */}
          <div>
            <ScoreReportForm data={reportData} onChange={setReportData} />
          </div>

          {/* Preview Section (scaled for display) */}
          <div>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-4 text-gray-800">Preview</h2>
              <div className="overflow-auto max-h-[80vh] border border-gray-200 rounded">
                <div className="transform scale-[0.5] origin-top-left" style={{ width: '200%' }}>
                  <ScoreReportPreview data={reportData} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
