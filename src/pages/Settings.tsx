import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Key, User, Save, Check, Eye, EyeOff, Moon, Sun } from 'lucide-react';
import { useTheme } from '../utils/ThemeContext';
import { useLanguage } from '../i18n/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';

interface StudentProfile {
  name: string;
  university: string;
  year: string;
  group: string;
}

export default function Settings() {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const [apiKey, setApiKey] = useState('');
  const [provider, setProvider] = useState<'groq' | 'anthropic'>('groq');
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState<StudentProfile>({ name: '', university: '', year: '4th', group: '' });

  useEffect(() => {
    setApiKey(localStorage.getItem('aiApiKey') || localStorage.getItem('claudeApiKey') || '');
    setProvider((localStorage.getItem('aiProvider') as 'groq' | 'anthropic') || 'groq');
    const p = localStorage.getItem('studentProfile');
    if (p) setProfile(JSON.parse(p));
  }, []);

  const handleSave = () => {
    localStorage.setItem('aiApiKey', apiKey);
    localStorage.setItem('aiProvider', provider);
    localStorage.setItem('claudeApiKey', apiKey); // backward compat
    localStorage.setItem('studentProfile', JSON.stringify(profile));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const inputClass = "w-full px-3.5 py-2.5 rounded-xl text-[14px] bg-[#f5f5f7] dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-[#f5f5f7] border border-transparent focus:border-[#0071e3] dark:focus:border-[#0a84ff] focus:ring-2 focus:ring-[#0071e3]/20 dark:focus:ring-[#0a84ff]/20 outline-none transition-all placeholder-[#aeaeb2] dark:placeholder-[#636366]";

  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-[#000000] transition-colors">
      <div className="bg-white/80 dark:bg-[#1c1c1e]/80 backdrop-blur-xl border-b border-black/10 dark:border-white/10">
        <div className="max-w-xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={() => navigate('/')} className="flex items-center gap-1 text-[#0071e3] dark:text-[#0a84ff] text-[15px]">
            <ArrowLeft className="w-4 h-4" /> {t.back}
          </button>
          <h1 className="text-[16px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">{t.settings}</h1>
          <div className="w-14" />
        </div>
      </div>

      <div className="max-w-xl mx-auto px-4 py-6 space-y-5">
        {/* Student Profile */}
        <div className="bg-white dark:bg-[#1c1c1e] rounded-2xl border border-black/5 dark:border-white/5 p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-[#0071e3]/10 dark:bg-[#0a84ff]/15 text-[#0071e3] dark:text-[#0a84ff] flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">{t.studentProfile}</h2>
              <p className="text-[12px] text-[#86868b]">{t.profileInfo}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[13px] font-medium text-[#86868b] mb-1.5">Full Name</label>
              <input value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} className={inputClass} placeholder="e.g. Omar Kutkut" />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#86868b] mb-1.5">University</label>
              <input value={profile.university} onChange={e => setProfile({ ...profile, university: e.target.value })} className={inputClass} placeholder="e.g. Hashemite University" />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#86868b] mb-1.5">Year</label>
              <select value={profile.year} onChange={e => setProfile({ ...profile, year: e.target.value })} className={inputClass}>
                <option value="3rd">3rd Year</option>
                <option value="4th">4th Year</option>
                <option value="5th">5th Year</option>
                <option value="6th">6th Year</option>
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#86868b] mb-1.5">Group</label>
              <input value={profile.group} onChange={e => setProfile({ ...profile, group: e.target.value })} className={inputClass} placeholder="e.g. Group B 1-2" />
            </div>
          </div>
        </div>

        {/* API Key */}
        <div className="bg-white dark:bg-[#1c1c1e] rounded-2xl border border-black/5 dark:border-white/5 p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-[#af52de]/10 dark:bg-[#bf5af2]/15 text-[#af52de] dark:text-[#bf5af2] flex items-center justify-center">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">{t.aiDiagnosis}</h2>
              <p className="text-[12px] text-[#86868b]">{t.aiDiagnosisSubtitle}</p>
            </div>
          </div>

          {/* Provider selector */}
          <div className="mb-3">
            <label className="block text-[13px] font-medium text-[#86868b] mb-1.5">{t.aiProvider}</label>
            <div className="flex gap-0.5 bg-[#f5f5f7] dark:bg-[#2c2c2e] rounded-xl p-0.5">
              <button
                onClick={() => setProvider('groq')}
                className={`flex-1 px-3 py-2 rounded-[10px] text-[13px] font-medium transition-all ${
                  provider === 'groq' ? 'bg-white dark:bg-[#48484a] text-[#1d1d1f] dark:text-[#f5f5f7] shadow-sm' : 'text-[#86868b]'
                }`}
              >
                {t.groqLabel}
              </button>
              <button
                onClick={() => setProvider('anthropic')}
                className={`flex-1 px-3 py-2 rounded-[10px] text-[13px] font-medium transition-all ${
                  provider === 'anthropic' ? 'bg-white dark:bg-[#48484a] text-[#1d1d1f] dark:text-[#f5f5f7] shadow-sm' : 'text-[#86868b]'
                }`}
              >
                {t.anthropicLabel}
              </button>
            </div>
          </div>

          <p className="text-[13px] text-[#86868b] dark:text-[#636366] mb-3">
            {provider === 'groq' ? t.groqInfo : t.anthropicInfo}
          </p>

          <div className="relative">
            <input
              type={showKey ? 'text' : 'password'}
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
              className={`${inputClass} pr-10 font-mono`}
              placeholder={provider === 'groq' ? 'gsk_...' : 'sk-ant-...'}
            />
            <button onClick={() => setShowKey(!showKey)} className="absolute right-3 top-2.5 text-[#aeaeb2] hover:text-[#86868b]">
              {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Appearance */}
        <div className="bg-white dark:bg-[#1c1c1e] rounded-2xl border border-black/5 dark:border-white/5 p-5">
          <h2 className="text-[15px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] mb-4">{t.appearance}</h2>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isDark ? <Moon className="w-5 h-5 text-[#0a84ff]" /> : <Sun className="w-5 h-5 text-[#ff9500]" />}
              <div>
                <p className="text-[14px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">{t.darkMode}</p>
                <p className="text-[12px] text-[#86868b]">{isDark ? 'On' : 'Off'}</p>
              </div>
            </div>
            <button onClick={toggleTheme} className={`relative w-[51px] h-[31px] rounded-full transition-colors ${isDark ? 'bg-[#30d158]' : 'bg-[#e9e9eb] dark:bg-[#39393d]'}`}>
              <div className={`absolute top-[2px] w-[27px] h-[27px] bg-white rounded-full shadow-sm transition-transform ${isDark ? 'translate-x-[22px]' : 'translate-x-[2px]'}`} />
            </button>
          </div>
        </div>

        <button onClick={handleSave} className="w-full py-3 bg-[#0071e3] text-white rounded-2xl hover:bg-[#0077ED] transition-colors font-medium text-[15px] flex items-center justify-center gap-2">
          {saved ? <><Check className="w-5 h-5" /> {t.saved}!</> : <><Save className="w-5 h-5" /> {t.saveSettings}</>}
        </button>
      </div>
    </div>
  );
}
