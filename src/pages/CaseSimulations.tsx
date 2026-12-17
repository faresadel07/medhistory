import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Play, Eye, EyeOff, Star, Moon, Sun, ChevronRight, Trash2, User, FolderOpen } from 'lucide-react';
import { cases } from '../data/cases';
import type { CaseStudy } from '../data/cases';
import { getSavedCases, deleteCase as deleteSavedCase } from '../utils/savedCases';
import type { SavedCase } from '../utils/savedCases';
import { useTheme } from '../utils/ThemeContext';
import { useLanguage } from '../i18n/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';

function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const colors: Record<string, string> = {
    Easy: 'bg-[#34c759]/10 text-[#34c759] dark:bg-[#30d158]/15 dark:text-[#30d158]',
    Medium: 'bg-[#ff9500]/10 text-[#ff9500] dark:bg-[#ff9f0a]/15 dark:text-[#ff9f0a]',
    Hard: 'bg-[#ff3b30]/10 text-[#ff3b30] dark:bg-[#ff453a]/15 dark:text-[#ff453a]',
  };
  return <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${colors[difficulty]}`}>{difficulty}</span>;
}

function CaseReveal({ caseData, onClose }: { caseData: CaseStudy; onClose: () => void }) {
  const [showDiagnosis, setShowDiagnosis] = useState(false);
  const { t } = useLanguage();
  return (
    <div className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-[#1c1c1e] rounded-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto p-6 border border-black/5 dark:border-white/10">
        <h2 className="text-[18px] font-bold text-[#1d1d1f] dark:text-[#f5f5f7] mb-2">{caseData.title}</h2>
        <DifficultyBadge difficulty={caseData.difficulty} />
        <div className="mt-4">
          <button onClick={() => setShowDiagnosis(!showDiagnosis)} className="flex items-center gap-2 text-[13px] font-medium text-[#af52de] dark:text-[#bf5af2] mb-3">
            {showDiagnosis ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showDiagnosis ? t.hideDiagnosis : t.revealDiagnosis}
          </button>
          {showDiagnosis && (
            <div className="space-y-4">
              <div className="p-4 bg-[#34c759]/5 dark:bg-[#30d158]/5 rounded-xl border border-[#34c759]/20 dark:border-[#30d158]/20">
                <h3 className="font-semibold text-[#34c759] dark:text-[#30d158] mb-1 flex items-center gap-1 text-[14px]">
                  <Star className="w-4 h-4" /> {t.mostLikelyDiagnosis}
                </h3>
                <p className="text-[#1d1d1f] dark:text-[#e5e5e7] text-[14px]">{caseData.expectedDiagnosis}</p>
              </div>
              <div>
                <h3 className="font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] mb-2 text-[14px]">{t.learningPoints}</h3>
                <ul className="space-y-1.5">
                  {caseData.learningPoints.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-[13px] text-[#1d1d1f]/80 dark:text-[#e5e5e7]/80">
                      <ChevronRight className="w-3.5 h-3.5 text-[#0071e3] dark:text-[#0a84ff] mt-0.5 shrink-0" /> {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
        <button onClick={onClose} className="mt-6 w-full py-2.5 bg-[#f5f5f7] dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-[#f5f5f7] rounded-xl hover:bg-[#e8e8ed] dark:hover:bg-[#38383a] transition-colors text-[14px] font-medium">
          {t.close}
        </button>
      </div>
    </div>
  );
}

export default function CaseSimulations() {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const [revealCase, setRevealCase] = useState<CaseStudy | null>(null);
  const [savedCases, setSavedCases] = useState<SavedCase[]>([]);
  const [activeSection, setActiveSection] = useState<'saved' | 'practice'>('saved');

  useEffect(() => {
    setSavedCases(getSavedCases());
  }, []);

  const handleStartPractice = (caseData: CaseStudy) => {
    localStorage.setItem('medicalHistoryDraft', JSON.stringify(caseData.data));
    navigate('/');
  };

  const handleOpenSaved = (saved: SavedCase) => {
    localStorage.setItem('medicalHistoryDraft', JSON.stringify(saved.data));
    navigate('/');
  };

  const handleDeleteSaved = (id: string) => {
    if (window.confirm(t.deleteCaseConfirm)) {
      deleteSavedCase(id);
      setSavedCases(getSavedCases());
    }
  };

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-[#000000] transition-colors">
      <div className="bg-white/80 dark:bg-[#1c1c1e]/80 backdrop-blur-xl border-b border-black/10 dark:border-white/10">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={() => navigate('/')} className="flex items-center gap-1 text-[#0071e3] dark:text-[#0a84ff] text-[15px]">
            <ArrowLeft className="w-4 h-4" /> {t.back}
          </button>
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#0071e3] dark:text-[#0a84ff]" />
            <h1 className="text-[16px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">{t.casesTitle}</h1>
          </div>
          <div className="flex items-center gap-1">
            <LanguageSwitcher />
            <button onClick={toggleTheme} className="p-2 text-[#86868b] hover:bg-black/5 dark:hover:bg-white/5 rounded-xl">
              {isDark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-5">
        {/* Tabs */}
        <div className="flex gap-0.5 bg-[#e8e8ed] dark:bg-[#2c2c2e] rounded-xl p-0.5 w-fit mb-5">
          <button
            onClick={() => setActiveSection('saved')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-[13px] font-medium transition-all ${
              activeSection === 'saved' ? 'bg-white dark:bg-[#48484a] text-[#1d1d1f] dark:text-[#f5f5f7] shadow-sm' : 'text-[#86868b]'
            }`}
          >
            <User className="w-3.5 h-3.5" /> {t.savedCases} {savedCases.length > 0 && <span className="bg-[#0071e3] text-white text-[10px] px-1.5 py-0.5 rounded-full">{savedCases.length}</span>}
          </button>
          <button
            onClick={() => setActiveSection('practice')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-[13px] font-medium transition-all ${
              activeSection === 'practice' ? 'bg-white dark:bg-[#48484a] text-[#1d1d1f] dark:text-[#f5f5f7] shadow-sm' : 'text-[#86868b]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" /> {t.practiceCases}
          </button>
        </div>

        {/* Saved Cases */}
        {activeSection === 'saved' && (
          <div>
            {savedCases.length === 0 ? (
              <div className="text-center py-16 px-4">
                <FolderOpen className="w-12 h-12 text-[#d1d1d6] dark:text-[#48484a] mx-auto mb-3" />
                <p className="text-[15px] text-[#86868b]">{t.savedCasesEmpty}</p>
              </div>
            ) : (
              <div className="space-y-2">
                {savedCases.map(saved => (
                  <div key={saved.id} className="bg-white dark:bg-[#1c1c1e] rounded-2xl border border-black/5 dark:border-white/5 p-4 flex items-center gap-4">
                    {/* Avatar */}
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 text-white font-semibold text-[15px] ${
                      saved.gender === 'male' ? 'bg-[#0071e3]' : saved.gender === 'female' ? 'bg-[#ff2d55]' : 'bg-[#86868b]'
                    }`}>
                      {saved.name.charAt(0).toUpperCase()}
                    </div>
                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] truncate">{saved.name}</h3>
                        <span className="text-[12px] text-[#86868b] shrink-0">{saved.age} {t.yr}</span>
                      </div>
                      <p className="text-[13px] text-[#86868b] truncate">{saved.chiefComplaint}</p>
                      <p className="text-[11px] text-[#aeaeb2] dark:text-[#636366] mt-0.5">{t.lastSaved}: {formatDate(saved.savedAt)}</p>
                    </div>
                    {/* Actions */}
                    <div className="flex gap-1.5 shrink-0">
                      <button onClick={() => handleOpenSaved(saved)} className="px-3 py-1.5 text-[12px] bg-[#0071e3] text-white rounded-lg hover:bg-[#0077ED] transition-colors font-medium">
                        {t.openCase}
                      </button>
                      <button onClick={() => handleDeleteSaved(saved.id)} className="p-1.5 text-[#ff3b30] hover:bg-[#ff3b30]/10 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Practice Cases */}
        {activeSection === 'practice' && (
          <div>
            <div className="mb-4">
              <h2 className="text-[20px] font-bold text-[#1d1d1f] dark:text-[#f5f5f7] tracking-tight">{t.virtualPatientCases}</h2>
              <p className="text-[13px] text-[#86868b] mt-1">{t.casesDescription}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {cases.map(c => (
                <div key={c.id} className="bg-white dark:bg-[#1c1c1e] rounded-2xl border border-black/5 dark:border-white/5 p-5 hover:shadow-md dark:hover:border-white/10 transition-all">
                  <div className="flex items-center gap-2 mb-2">
                    <DifficultyBadge difficulty={c.difficulty} />
                    <span className="text-[11px] text-[#86868b]">{c.category}</span>
                  </div>
                  <h3 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] mb-1">{c.title}</h3>
                  <p className="text-[13px] text-[#86868b] dark:text-[#636366] mb-4">{c.description}</p>
                  <div className="flex gap-2">
                    <button onClick={() => handleStartPractice(c)} className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-[#0071e3] text-white text-[13px] rounded-xl hover:bg-[#0077ED] transition-colors font-medium">
                      <Play className="w-3.5 h-3.5" /> {t.practice}
                    </button>
                    <button onClick={() => setRevealCase(c)} className="flex items-center gap-1.5 px-3 py-2 text-[13px] text-[#86868b] border border-black/10 dark:border-white/10 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                      <Eye className="w-3.5 h-3.5" /> {t.answer}
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center p-6 rounded-2xl border border-dashed border-black/10 dark:border-white/10">
              <p className="text-[14px] text-[#86868b]">{t.moreCasesComing}</p>
            </div>
          </div>
        )}
      </div>

      {revealCase && <CaseReveal caseData={revealCase} onClose={() => setRevealCase(null)} />}
    </div>
  );
}
