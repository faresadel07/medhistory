import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Printer, Copy, Check, Stethoscope, Brain, Download, Moon, Sun, Loader2, AlertCircle, Save, UserPlus } from 'lucide-react';
import type { MedicalHistoryForm } from '../types/medicalHistory';
import { generateReport, generateDifferentialDiagnosis } from '../utils/generateReport';
import { getAIDiagnosis } from '../utils/aiDiagnosis';
import { saveCase } from '../utils/savedCases';
import { useTheme } from '../utils/ThemeContext';
import { useLanguage } from '../i18n/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';

export default function Report() {
  const [formData, setFormData] = useState<MedicalHistoryForm | null>(null);
  const [activeTab, setActiveTab] = useState<'report' | 'diagnosis'>('report');
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [aiResult, setAiResult] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [caseSaved, setCaseSaved] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();

  useEffect(() => {
    const saved = localStorage.getItem('medicalHistoryData');
    if (saved) {
      setFormData(JSON.parse(saved));
    } else {
      navigate('/');
    }
  }, [navigate]);

  if (!formData) return null;

  const report = generateReport(formData);
  const basicDiagnosis = generateDifferentialDiagnosis(formData);
  const apiKey = localStorage.getItem('aiApiKey') || localStorage.getItem('claudeApiKey') || '';
  const provider = (localStorage.getItem('aiProvider') as 'groq' | 'anthropic') || 'groq';

  const handleAIDiagnosis = async () => {
    if (!apiKey) {
      setAiError('Please add your API key in Settings first.');
      return;
    }
    setAiLoading(true);
    setAiError('');
    setAiResult('');
    try {
      await getAIDiagnosis(formData, apiKey, (text) => {
        setAiResult(text);
      }, provider);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Failed to get AI diagnosis');
    } finally {
      setAiLoading(false);
    }
  };

  const handleCopy = async () => {
    const text = activeTab === 'report' ? report : (aiResult || basicDiagnosis);
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportPDF = async () => {
    if (!reportRef.current) return;
    setExporting(true);
    try {
      const html2pdf = (await import('html2pdf.js')).default;
      const element = reportRef.current;
      const patientName = formData.patientProfile.name || 'Patient';
      const opt = {
        margin: [10, 10, 10, 10],
        filename: `Medical_History_${patientName.replace(/\s+/g, '_')}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const },
      };
      await html2pdf().set(opt).from(element).save();
    } catch (err) {
      console.error('PDF export failed:', err);
      alert('Failed to export PDF. Please try the Print option instead.');
    } finally {
      setExporting(false);
    }
  };

  const renderMarkdown = (text: string) => {
    return text.split('\n').map((line, i) => {
      if (line.startsWith('### ')) {
        return <h3 key={i} className="text-base font-bold text-gray-800 dark:text-gray-100 mt-4 mb-2 print:text-black">{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={i} className="text-lg font-bold text-gray-800 dark:text-gray-100 mt-6 mb-2 print:text-black">{line.replace('## ', '')}</h2>;
      }
      if (line.startsWith('# ')) {
        return <h1 key={i} className="text-xl font-bold text-gray-800 dark:text-gray-100 mt-6 mb-3 print:text-black">{line.replace('# ', '')}</h1>;
      }
      if (line.startsWith('**') && line.endsWith('**')) {
        return <h2 key={i} className="text-lg font-bold text-gray-800 dark:text-gray-100 mt-6 mb-2 print:text-black">{line.replace(/\*\*/g, '')}</h2>;
      }
      if (line.includes('**')) {
        const parts = line.split(/\*\*(.*?)\*\*/g);
        return (
          <p key={i} className="text-gray-700 dark:text-gray-300 leading-relaxed mb-1 print:text-black">
            {parts.map((part, j) => j % 2 === 1 ? <strong key={j} className="font-semibold text-gray-800 dark:text-gray-100">{part}</strong> : part)}
          </p>
        );
      }
      if (line.startsWith('*') && line.endsWith('*') && !line.startsWith('**')) {
        const clean = line.replace(/^\*|\*$/g, '');
        return <h3 key={i} className="text-sm font-semibold text-blue-700 dark:text-blue-400 mt-3 mb-1 italic print:text-blue-800">{clean}</h3>;
      }
      if (line.startsWith('|')) {
        if (line.includes('---')) return null;
        const cells = line.split('|').filter(c => c.trim());
        if (cells.length === 0) return null;
        const isHeader = i > 0 && text.split('\n')[i + 1]?.includes('---');
        return (
          <div key={i} className={`grid gap-1 text-xs ${isHeader ? 'font-semibold bg-gray-100 dark:bg-gray-700' : 'bg-white dark:bg-gray-800'} border-b border-gray-100 dark:border-gray-700 py-1 px-2 print:bg-white print:text-black`}
            style={{ gridTemplateColumns: `repeat(${cells.length}, 1fr)` }}>
            {cells.map((cell, j) => <span key={j} className="truncate">{cell.trim()}</span>)}
          </div>
        );
      }
      if (line.startsWith('>')) {
        return <blockquote key={i} className="border-l-4 border-amber-400 bg-amber-50 dark:bg-amber-900/20 px-4 py-2 text-sm text-amber-800 dark:text-amber-300 my-2 rounded-r">{line.replace(/^>\s*/, '')}</blockquote>;
      }
      if (line.match(/^\d+\.\s/)) {
        return <li key={i} className="text-gray-700 dark:text-gray-300 text-sm ml-6 mb-1 list-decimal print:text-black">{line.replace(/^\d+\.\s/, '')}</li>;
      }
      if (line.startsWith('- ')) {
        return <li key={i} className="text-gray-700 dark:text-gray-300 text-sm ml-4 mb-1 list-disc print:text-black">{line.replace('- ', '')}</li>;
      }
      if (line.startsWith('---')) {
        return <hr key={i} className="my-4 border-gray-200 dark:border-gray-600" />;
      }
      if (line.trim() === '') return <div key={i} className="h-2" />;
      return <p key={i} className="text-gray-700 dark:text-gray-300 leading-relaxed print:text-black">{line}</p>;
    });
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-[#000000] transition-colors duration-300">
      {/* Header */}
      <div className="bg-white/80 dark:bg-[#1c1c1e]/80 backdrop-blur-xl border-b border-black/10 dark:border-white/10 sticky top-0 z-10 no-print">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={() => navigate('/')} className="flex items-center gap-1 text-[#0071e3] dark:text-[#0a84ff] text-[15px]">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <div className="flex gap-1">
            <button onClick={toggleTheme} className="p-2 text-[#86868b] hover:bg-black/5 dark:hover:bg-white/5 rounded-xl transition-colors">
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={handleCopy} className="flex items-center gap-1 px-3 py-1.5 text-[13px] text-[#86868b] hover:bg-black/5 dark:hover:bg-white/5 rounded-xl transition-colors">
              {copied ? <Check className="w-4 h-4 text-[#34c759]" /> : <Copy className="w-4 h-4" />}
              <span className="hidden md:inline">{copied ? t.copied : t.copy}</span>
            </button>
            <button
              onClick={() => { if (formData) { saveCase(formData); setCaseSaved(true); setTimeout(() => setCaseSaved(false), 2000); } }}
              className="flex items-center gap-1 px-3 py-1.5 text-[13px] bg-[#0071e3] text-white rounded-full hover:bg-[#0077ED] transition-colors font-medium"
            >
              {caseSaved ? <><Check className="w-3.5 h-3.5" /> {t.caseSaved}</> : <><Save className="w-3.5 h-3.5" /> {t.saveCase}</>}
            </button>
            <button onClick={handleExportPDF} disabled={exporting} className="flex items-center gap-1 px-3 py-1.5 text-[13px] bg-[#34c759] text-white rounded-full hover:bg-[#30d158] transition-colors disabled:opacity-50 font-medium">
              <Download className="w-3.5 h-3.5" /> PDF
            </button>
            <button onClick={() => window.print()} className="p-2 text-[#86868b] hover:bg-black/5 dark:hover:bg-white/5 rounded-xl transition-colors">
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-3xl mx-auto px-4 pt-4 no-print">
        <div className="flex gap-0.5 bg-[#e8e8ed] dark:bg-[#2c2c2e] rounded-xl p-0.5 w-fit">
          <button
            onClick={() => setActiveTab('report')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-[13px] font-medium transition-all ${
              activeTab === 'report' ? 'bg-white dark:bg-[#48484a] text-[#1d1d1f] dark:text-[#f5f5f7] shadow-sm' : 'text-[#86868b]'
            }`}
          >
            <Stethoscope className="w-3.5 h-3.5" /> Report
          </button>
          <button
            onClick={() => setActiveTab('diagnosis')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-[13px] font-medium transition-all ${
              activeTab === 'diagnosis' ? 'bg-white dark:bg-[#48484a] text-[#1d1d1f] dark:text-[#f5f5f7] shadow-sm' : 'text-[#86868b]'
            }`}
          >
            <Brain className="w-3.5 h-3.5" /> Diagnosis
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-4">
        <div ref={reportRef} className="bg-white dark:bg-[#1c1c1e] rounded-2xl border border-black/5 dark:border-white/5 p-6 md:p-8 print:shadow-none print:border-none print:bg-white">
          {activeTab === 'report' ? (
            <div>
              <div className="text-center mb-6 pb-4 border-b border-gray-200 dark:border-gray-600">
                <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100 print:text-black">Medical History Report</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Patient: {formData.patientProfile.name || 'N/A'} | Generated on {new Date().toLocaleDateString()}
                </p>
              </div>
              <div className="prose prose-sm max-w-none">
                {renderMarkdown(report)}
              </div>
            </div>
          ) : (
            <div>
              <div className="text-center mb-6 pb-4 border-b border-gray-200 dark:border-gray-600">
                <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100 flex items-center justify-center gap-2 print:text-black">
                  <Brain className="w-6 h-6 text-purple-600 dark:text-purple-400" /> Differential Diagnosis
                </h1>
              </div>

              {/* AI Diagnosis Button */}
              <div className="mb-6 no-print">
                <button
                  onClick={handleAIDiagnosis}
                  disabled={aiLoading}
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl hover:from-purple-700 hover:to-indigo-700 transition-all font-medium flex items-center justify-center gap-2 disabled:opacity-60 shadow-lg shadow-purple-200 dark:shadow-purple-900/30"
                >
                  {aiLoading ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Analyzing with AI...</>
                  ) : (
                    <><Brain className="w-5 h-5" /> {aiResult ? 'Re-analyze' : 'Get AI Diagnosis'} (Claude API)</>
                  )}
                </button>
                {!apiKey && (
                  <p className="text-xs text-amber-600 dark:text-amber-400 mt-2 text-center">
                    Add your API key in Settings to enable AI diagnosis
                  </p>
                )}
                {aiError && (
                  <div className="mt-3 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                    <p className="text-sm text-red-600 dark:text-red-400">{aiError}</p>
                  </div>
                )}
              </div>

              {/* AI Result or Basic Diagnosis */}
              <div className="prose prose-sm max-w-none">
                {aiResult ? renderMarkdown(aiResult) : renderMarkdown(basicDiagnosis)}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
