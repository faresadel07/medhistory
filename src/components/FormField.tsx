import { Mic, MicOff } from 'lucide-react';
import { useSpeechToText } from '../utils/useSpeechToText';
import { useLanguage } from '../i18n/LanguageContext';

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'date' | 'time' | 'number';
  className?: string;
  enableVoice?: boolean;
}

export function TextField({ label, value, onChange, placeholder, type = 'text', className = '', enableVoice = false }: TextFieldProps) {
  const { isListening, isSupported, startListening, stopListening } = useSpeechToText();
  const showMic = enableVoice && isSupported && type === 'text';

  return (
    <div className={className}>
      <label className="block text-[13px] font-medium text-[#86868b] dark:text-[#98989d] mb-1.5">{label}</label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full px-3.5 py-2.5 rounded-xl text-[14px] bg-[#f5f5f7] dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-[#f5f5f7] placeholder-[#aeaeb2] dark:placeholder-[#636366] border outline-none transition-all ${
            isListening
              ? 'border-red-400 dark:border-red-500 ring-2 ring-red-100 dark:ring-red-900/30'
              : 'border-transparent focus:border-[#0071e3] dark:focus:border-[#0a84ff] focus:ring-2 focus:ring-[#0071e3]/20 dark:focus:ring-[#0a84ff]/20'
          } ${showMic ? 'pr-9' : ''}`}
        />
        {showMic && (
          <button
            type="button"
            onClick={() => isListening ? stopListening() : startListening((text) => onChange(text))}
            className={`absolute right-2 top-2 p-1 rounded-lg transition-colors ${
              isListening ? 'text-red-500 bg-red-50 dark:bg-red-900/30 animate-pulse' : 'text-[#aeaeb2] hover:text-[#86868b] hover:bg-black/5 dark:hover:bg-white/5'
            }`}
            title={isListening ? 'Stop recording' : 'Voice input'}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>
        )}
      </div>
    </div>
  );
}

interface TextAreaFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  className?: string;
  enableVoice?: boolean;
}

export function TextAreaField({ label, value, onChange, placeholder, rows = 2, className = '', enableVoice = false }: TextAreaFieldProps) {
  const { isListening, isSupported, startListening, stopListening } = useSpeechToText();
  const showMic = enableVoice && isSupported;

  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-1.5">
        <label className="block text-[13px] font-medium text-[#86868b] dark:text-[#98989d]">{label}</label>
        {showMic && (
          <button
            type="button"
            onClick={() => isListening ? stopListening() : startListening((text) => onChange(value + ' ' + text))}
            className={`p-1 rounded-lg transition-colors ${
              isListening ? 'text-red-500 bg-red-50 dark:bg-red-900/30 animate-pulse' : 'text-[#aeaeb2] hover:text-[#86868b] hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>
        )}
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className={`w-full px-3.5 py-2.5 rounded-xl text-[14px] bg-[#f5f5f7] dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-[#f5f5f7] placeholder-[#aeaeb2] dark:placeholder-[#636366] border outline-none transition-all resize-y ${
          isListening
            ? 'border-red-400 dark:border-red-500'
            : 'border-transparent focus:border-[#0071e3] dark:focus:border-[#0a84ff] focus:ring-2 focus:ring-[#0071e3]/20 dark:focus:ring-[#0a84ff]/20'
        }`}
      />
    </div>
  );
}

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  className?: string;
}

export function SelectField({ label, value, onChange, options, className = '' }: SelectFieldProps) {
  const { t } = useLanguage();
  return (
    <div className={className}>
      <label className="block text-[13px] font-medium text-[#86868b] dark:text-[#98989d] mb-1.5">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3.5 py-2.5 rounded-xl text-[14px] bg-[#f5f5f7] dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-[#f5f5f7] border border-transparent focus:border-[#0071e3] dark:focus:border-[#0a84ff] focus:ring-2 focus:ring-[#0071e3]/20 dark:focus:ring-[#0a84ff]/20 outline-none transition-all appearance-none cursor-pointer"
      >
        <option value="">{t.select}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}

interface CheckboxFieldProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}

export function CheckboxField({ label, checked, onChange, className = '' }: CheckboxFieldProps) {
  return (
    <label className={`flex items-center gap-2.5 cursor-pointer group ${className}`}>
      <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
        checked
          ? 'bg-[#0071e3] dark:bg-[#0a84ff] border-[#0071e3] dark:border-[#0a84ff]'
          : 'border-[#d1d1d6] dark:border-[#48484a] group-hover:border-[#0071e3] dark:group-hover:border-[#0a84ff]'
      }`}>
        {checked && (
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="sr-only" />
      <span className="text-[14px] text-[#1d1d1f] dark:text-[#e5e5e7]">{label}</span>
    </label>
  );
}
