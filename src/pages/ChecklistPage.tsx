import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ClipboardCheck, Moon, Sun } from 'lucide-react';
import type { MedicalHistoryForm } from '../types/medicalHistory';
import { initialFormData } from '../types/medicalHistory';
import OsceChecklist from '../components/OsceChecklist';
import { useTheme } from '../utils/ThemeContext';
import { useLanguage } from '../i18n/LanguageContext';

export default function ChecklistPage() {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const [formData, setFormData] = useState<MedicalHistoryForm>(initialFormData);

  useEffect(() => {
    const saved = localStorage.getItem('medicalHistoryDraft');
    if (saved) setFormData(JSON.parse(saved));
  }, []);

  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-[#000000] transition-colors">
      <div className="bg-white/80 dark:bg-[#1c1c1e]/80 backdrop-blur-xl border-b border-black/10 dark:border-white/10">
        <div className="max-w-xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={() => navigate('/')} className="flex items-center gap-1 text-[#0071e3] dark:text-[#0a84ff] text-[15px]">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <div className="flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-[#34c759] dark:text-[#30d158]" />
            <h1 className="text-[16px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">OSCE Checklist</h1>
          </div>
          <button onClick={toggleTheme} className="p-2 text-[#86868b] hover:bg-black/5 dark:hover:bg-white/5 rounded-xl">
            {isDark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          </button>
        </div>
      </div>

      <div className="max-w-xl mx-auto px-4 py-6">
        <div className="mb-4">
          <h2 className="text-[20px] font-bold text-[#1d1d1f] dark:text-[#f5f5f7] tracking-tight">History Taking Checklist</h2>
          <p className="text-[13px] text-[#86868b] mt-1">Check your progress against OSCE marking criteria.</p>
        </div>
        <OsceChecklist data={formData} />
      </div>
    </div>
  );
}
