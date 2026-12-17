import { useLanguage } from '../i18n/LanguageContext';

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <button
      onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
      className="px-2 py-1.5 text-[12px] font-semibold text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-[#f5f5f7] hover:bg-black/5 dark:hover:bg-white/5 rounded-xl transition-colors"
      title={lang === 'en' ? 'التبديل للعربية' : 'Switch to English'}
    >
      {lang === 'en' ? 'عربي' : 'EN'}
    </button>
  );
}
