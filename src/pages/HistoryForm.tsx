import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User, FileText, Activity, Stethoscope, Pill, Users, Heart,
  ClipboardList, Plus, Trash2, ArrowRight, RotateCcw, Moon, Sun, Save,
  Settings, BookOpen, ClipboardCheck
} from 'lucide-react';
import FormSection from '../components/FormSection';
import { TextField, TextAreaField, SelectField, CheckboxField } from '../components/FormField';
import type { MedicalHistoryForm } from '../types/medicalHistory';
import { initialFormData } from '../types/medicalHistory';
import { useTheme } from '../utils/ThemeContext';
import { useLanguage } from '../i18n/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';

export default function HistoryForm() {
  const [formData, setFormData] = useState<MedicalHistoryForm>(() => {
    const saved = localStorage.getItem('medicalHistoryDraft');
    return saved ? JSON.parse(saved) : initialFormData;
  });
  const [lastSaved, setLastSaved] = useState<string>('');
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();

  // Auto-save every 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem('medicalHistoryDraft', JSON.stringify(formData));
      setLastSaved(new Date().toLocaleTimeString());
    }, 5000);
    return () => clearTimeout(timer);
  }, [formData]);

  // Calculate form completion percentage
  const calcProgress = useCallback(() => {
    const p = formData.patientProfile;
    const cc = formData.chiefComplaint;
    const hpi = formData.hpi;
    let filled = 0;
    let total = 0;
    // Check key fields
    const keyFields = [p.name, p.age, p.gender, cc.complaint1, cc.duration1, hpi.site, hpi.onsetType, hpi.character, hpi.severity, hpi.exacerbatedBy, hpi.relievedBy, hpi.duration];
    keyFields.forEach(f => { total++; if (f) filled++; });
    return Math.round((filled / total) * 100);
  }, [formData]);

  const progress = calcProgress();

  const updatePatientProfile = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, patientProfile: { ...prev.patientProfile, [field]: value } }));
  };
  const updateCC = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, chiefComplaint: { ...prev.chiefComplaint, [field]: value } }));
  };
  const updateHPI = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, hpi: { ...prev.hpi, [field]: value } }));
  };
  const updateROS = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, reviewOfSystems: { ...prev.reviewOfSystems, [field]: value } }));
  };
  const updatePMH = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, pastMedicalHistory: { ...prev.pastMedicalHistory, [field]: value } }));
  };
  const updateDH = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, drugHistory: { ...prev.drugHistory, [field]: value } }));
  };
  const updateDrug = (index: number, field: string, value: string) => {
    setFormData(prev => {
      const drugs = [...prev.drugHistory.drugs];
      drugs[index] = { ...drugs[index], [field]: value };
      return { ...prev, drugHistory: { ...prev.drugHistory, drugs } };
    });
  };
  const addDrug = () => {
    setFormData(prev => ({
      ...prev,
      drugHistory: {
        ...prev.drugHistory,
        drugs: [...prev.drugHistory.drugs, { name: '', dose: '', regimen: '', duration: '', indication: '', sideEffects: '' }]
      }
    }));
  };
  const removeDrug = (index: number) => {
    setFormData(prev => ({
      ...prev,
      drugHistory: {
        ...prev.drugHistory,
        drugs: prev.drugHistory.drugs.filter((_, i) => i !== index)
      }
    }));
  };
  const updateFH = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, familyHistory: { ...prev.familyHistory, [field]: value } }));
  };
  const updateSH = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, socialHistory: { ...prev.socialHistory, [field]: value } }));
  };

  const handleSubmit = () => {
    localStorage.setItem('medicalHistoryData', JSON.stringify(formData));
    navigate('/report');
  };

  const handleReset = () => {
    if (window.confirm(t.confirm)) {
      setFormData(initialFormData);
      localStorage.removeItem('medicalHistoryDraft');
    }
  };

  const p = formData.patientProfile;
  const cc = formData.chiefComplaint;
  const hpi = formData.hpi;
  const ros = formData.reviewOfSystems;
  const pmh = formData.pastMedicalHistory;
  const dh = formData.drugHistory;
  const fh = formData.familyHistory;
  const sh = formData.socialHistory;

  return (
    <div className="min-h-screen bg-[#f5f5f7] dark:bg-[#000000] transition-colors duration-300">
      {/* Header */}
      <div className="bg-white/80 dark:bg-[#1c1c1e]/80 backdrop-blur-xl border-b border-black/10 dark:border-white/10 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#0071e3] rounded-xl flex items-center justify-center">
              <Stethoscope className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-[16px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] tracking-tight">{t.appName}</h1>
              {lastSaved && (
                <p className="text-[11px] text-[#86868b] dark:text-[#636366] flex items-center gap-1">
                  <Save className="w-2.5 h-2.5" /> Saved {lastSaved}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1">
            <LanguageSwitcher />
            <button onClick={() => navigate('/cases')} className="p-2 text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-[#f5f5f7] hover:bg-black/5 dark:hover:bg-white/5 rounded-xl transition-colors" title={t.navCases}>
              <BookOpen className="w-[18px] h-[18px]" />
            </button>
            <button onClick={() => navigate('/checklist')} className="p-2 text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-[#f5f5f7] hover:bg-black/5 dark:hover:bg-white/5 rounded-xl transition-colors" title={t.navChecklist}>
              <ClipboardCheck className="w-[18px] h-[18px]" />
            </button>
            <button onClick={() => navigate('/settings')} className="p-2 text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-[#f5f5f7] hover:bg-black/5 dark:hover:bg-white/5 rounded-xl transition-colors" title={t.navSettings}>
              <Settings className="w-[18px] h-[18px]" />
            </button>
            <button onClick={toggleTheme} className="p-2 text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-[#f5f5f7] hover:bg-black/5 dark:hover:bg-white/5 rounded-xl transition-colors" title={t.navDarkMode}>
              {isDark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>
            <div className="w-px h-5 bg-black/10 dark:bg-white/10 mx-1" />
            <button onClick={handleReset} className="hidden md:flex items-center gap-1 px-3 py-1.5 text-[13px] text-[#86868b] hover:text-[#1d1d1f] dark:hover:text-[#f5f5f7] hover:bg-black/5 dark:hover:bg-white/5 rounded-xl transition-colors">
              <RotateCcw className="w-3.5 h-3.5" /> {t.reset}
            </button>
            <button onClick={handleSubmit} className="flex items-center gap-1.5 px-4 py-1.5 text-[13px] bg-[#0071e3] text-white rounded-full hover:bg-[#0077ED] transition-colors font-medium">
              {t.generate} <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        {/* Progress bar */}
        <div className="h-[2px] bg-black/5 dark:bg-white/5">
          <div className="h-full bg-[#0071e3] dark:bg-[#0a84ff] transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-5 space-y-3">

        {/* Patient Profile */}
        <FormSection title={t.patientProfile} icon={<User className="w-5 h-5" />} defaultOpen={true}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            <TextField label={t.fullName} value={p.name} onChange={v => updatePatientProfile('name', v)} placeholder={t.phName} />
            <TextField label={t.age} value={p.age} onChange={v => updatePatientProfile('age', v)} placeholder={t.phAge} type="number" />
            <SelectField label={t.gender} value={p.gender} onChange={v => updatePatientProfile('gender', v)}
              options={[{ value: 'male', label: t.male }, { value: 'female', label: t.female }]} />
            <SelectField label={t.maritalStatus} value={p.maritalStatus} onChange={v => updatePatientProfile('maritalStatus', v)}
              options={[{ value: 'single', label: t.single }, { value: 'married', label: t.married }, { value: 'divorced', label: t.divorced }, { value: 'widow', label: t.widow }]} />
            <TextField label={t.livesIn} value={p.livesIn} onChange={v => updatePatientProfile('livesIn', v)} placeholder={t.phLivesIn} />
            <TextField label={t.occupation} value={p.occupation} onChange={v => updatePatientProfile('occupation', v)} placeholder={t.phOccupation} />
            <SelectField label={t.admittedVia} value={p.admittedVia} onChange={v => updatePatientProfile('admittedVia', v)}
              options={[{ value: 'ER', label: t.er }, { value: 'outpatient clinic', label: t.outpatientClinic }, { value: 'referral', label: t.referral }]} />
            <TextField label={t.admissionDate} value={p.admissionDate} onChange={v => updatePatientProfile('admissionDate', v)} type="date" />
            <TextField label={t.admissionTime} value={p.admissionTime} onChange={v => updatePatientProfile('admissionTime', v)} type="time" />
            <TextField label={t.historyTakenBy} value={p.historyTakenBy} onChange={v => updatePatientProfile('historyTakenBy', v)} placeholder={t.phHistorian} />
            <TextField label={t.historyDate} value={p.historyDate} onChange={v => updatePatientProfile('historyDate', v)} type="date" />
            <TextField label={t.historyTime} value={p.historyTime} onChange={v => updatePatientProfile('historyTime', v)} type="time" />
          </div>
        </FormSection>

        {/* Chief Complaint */}
        <FormSection title={t.chiefComplaint} icon={<FileText className="w-5 h-5" />} defaultOpen={true}>
          <p className="text-[12px] text-[#86868b] dark:text-[#636366] mb-3">{t.ccNote}</p>
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
              <TextField className="md:col-span-2" label={`${t.complaint} 1`} value={cc.complaint1} onChange={v => updateCC('complaint1', v)} placeholder={t.phComplaint} enableVoice />
              <TextField label={`${t.duration}`} value={cc.duration1} onChange={v => updateCC('duration1', v)} placeholder={t.phDuration} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
              <TextField className="md:col-span-2" label={`${t.complaint} 2 (${t.optional})`} value={cc.complaint2} onChange={v => updateCC('complaint2', v)} />
              <TextField label={t.duration} value={cc.duration2} onChange={v => updateCC('duration2', v)} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
              <TextField className="md:col-span-2" label={`${t.complaint} 3 (${t.optional})`} value={cc.complaint3} onChange={v => updateCC('complaint3', v)} />
              <TextField label={t.duration} value={cc.duration3} onChange={v => updateCC('duration3', v)} />
            </div>
          </div>
        </FormSection>

        {/* HPI */}
        <FormSection title={t.hpiTitle} icon={<Activity className="w-5 h-5" />}>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <TextField label={t.site} value={hpi.site} onChange={v => updateHPI('site', v)} placeholder={t.phSite} />
              <SelectField label={t.localization} value={hpi.localization} onChange={v => updateHPI('localization', v)}
                options={[{ value: 'localized', label: t.localized }, { value: 'generalized', label: t.generalized }]} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <SelectField label={t.onset} value={hpi.onsetType} onChange={v => updateHPI('onsetType', v)}
                options={[{ value: 'gradual', label: t.gradual }, { value: 'sudden', label: t.sudden }]} />
              <TextField label={t.whileDoing} value={hpi.onsetWhileDoing} onChange={v => updateHPI('onsetWhileDoing', v)} placeholder={t.phWhileDoing} />
              <TextField label={t.rateOfDevelopment} value={hpi.rateOfDevelopment} onChange={v => updateHPI('rateOfDevelopment', v)} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <TextField label={t.character} value={hpi.character} onChange={v => updateHPI('character', v)} placeholder={t.phCharacter} enableVoice />
              <TextField label={t.radiation} value={hpi.radiation} onChange={v => updateHPI('radiation', v)} placeholder={t.phRadiation} />
            </div>

            <div>
              <label className="block text-[13px] font-medium text-[#86868b] dark:text-[#98989d] mb-2">{t.constitutionalSymptoms}</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                <CheckboxField label={t.fever} checked={hpi.fever} onChange={v => updateHPI('fever', v)} />
                <CheckboxField label={t.chills} checked={hpi.chills} onChange={v => updateHPI('chills', v)} />
                <CheckboxField label={t.rigors} checked={hpi.rigors} onChange={v => updateHPI('rigors', v)} />
                <CheckboxField label={t.weightLoss} checked={hpi.weightLoss} onChange={v => updateHPI('weightLoss', v)} />
                <CheckboxField label={t.fatigue} checked={hpi.fatigue} onChange={v => updateHPI('fatigue', v)} />
                <CheckboxField label={t.nightSweating} checked={hpi.nightSweating} onChange={v => updateHPI('nightSweating', v)} />
              </div>
              <TextField className="mt-2" label={t.otherConstitutional} value={hpi.otherConstitutional} onChange={v => updateHPI('otherConstitutional', v)} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <TextField label={t.totalDuration} value={hpi.duration} onChange={v => updateHPI('duration', v)} placeholder={t.phDuration2} />
              <SelectField label={t.pattern} value={hpi.pattern} onChange={v => updateHPI('pattern', v)}
                options={[{ value: 'episodic', label: t.episodic }, { value: 'continuous', label: t.continuous }]} />
              <CheckboxField label={t.progressive} checked={hpi.progressive} onChange={v => updateHPI('progressive', v)} className="self-end pb-2" />
            </div>

            {hpi.pattern === 'episodic' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3 bg-[#0071e3]/5 dark:bg-[#0a84ff]/5 rounded-xl">
                <TextField label={t.episodeDuration} value={hpi.episodeDuration} onChange={v => updateHPI('episodeDuration', v)} placeholder={t.phEpisodeDuration} />
                <TextField label={t.frequency} value={hpi.episodeFrequency} onChange={v => updateHPI('episodeFrequency', v)} placeholder={t.phFrequency} />
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <TextField label={t.severityChanges} value={hpi.severityChanges} onChange={v => updateHPI('severityChanges', v)} />
              <TextField label={t.diurnalVariations} value={hpi.diurnalVariations} onChange={v => updateHPI('diurnalVariations', v)} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <TextField label={t.exacerbatedBy} value={hpi.exacerbatedBy} onChange={v => updateHPI('exacerbatedBy', v)} placeholder={t.phExacerbated} />
              <TextField label={t.relievedBy} value={hpi.relievedBy} onChange={v => updateHPI('relievedBy', v)} placeholder={t.phRelieved} />
              <TextField label={t.severity} value={hpi.severity} onChange={v => updateHPI('severity', v)} placeholder={t.phSeverity} />
            </div>

            <TextField label={t.historyOfSimilar} value={hpi.historyOfSimilar} onChange={v => updateHPI('historyOfSimilar', v)} placeholder={t.phSimilar} />
            <TextAreaField label={t.additionalInfo} value={hpi.additionalInfo} onChange={v => updateHPI('additionalInfo', v)} rows={3} enableVoice />
          </div>
        </FormSection>

        {/* Review of Systems */}
        <FormSection title={t.rosTitle} icon={<ClipboardList className="w-5 h-5" />}>
          <div className="space-y-5">
            {/* General */}
            <div>
              <h3 className="text-[13px] font-semibold text-[#0071e3] dark:text-[#0a84ff] mb-2 pb-1.5 border-b border-[#0071e3]/10 dark:border-[#0a84ff]/10">{t.general}</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <TextField label={t.wellBeing} value={ros.wellBeing} onChange={v => updateROS('wellBeing', v)} placeholder={t.phWellBeing} />
                <TextField label={t.sleep} value={ros.sleep} onChange={v => updateROS('sleep', v)} placeholder={t.phSleep} />
                <TextField label={t.appetite} value={ros.appetite} onChange={v => updateROS('appetite', v)} placeholder={t.phAppetite} />
                <TextField label={t.mood} value={ros.mood} onChange={v => updateROS('mood', v)} placeholder={t.phMood} />
                <TextField label={t.energy} value={ros.energy} onChange={v => updateROS('energy', v)} placeholder={t.phEnergy} />
                <TextField label={t.weightChange} value={ros.weightChange} onChange={v => updateROS('weightChange', v)} placeholder={t.phWeightChange} />
              </div>
            </div>

            {/* CVS */}
            <div>
              <h3 className="text-[13px] font-semibold text-[#ff3b30] dark:text-[#ff453a] mb-2 pb-1.5 border-b border-[#ff3b30]/10 dark:border-[#ff453a]/10">{t.cvs}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <TextField label={t.chestPain} value={ros.chestPain} onChange={v => updateROS('chestPain', v)} placeholder={t.phChestPain} />
                <TextField label={t.palpitations} value={ros.palpitations} onChange={v => updateROS('palpitations', v)} placeholder={t.phPalpitations} />
                <TextField label={t.breathlessness} value={ros.breathlessness} onChange={v => updateROS('breathlessness', v)} placeholder={t.phChestPain} />
                <TextField label={t.orthopnea} value={ros.orthopnea} onChange={v => updateROS('orthopnea', v)} placeholder={t.phOrthopnea} />
                <TextField label={t.pnd} value={ros.pnd} onChange={v => updateROS('pnd', v)} placeholder={t.phPND} />
                <TextField label={t.syncope} value={ros.syncope} onChange={v => updateROS('syncope', v)} />
                <TextField label={t.ankleSwelling} value={ros.ankleSwelling} onChange={v => updateROS('ankleSwelling', v)} />
                <TextField label={t.claudication} value={ros.claudication} onChange={v => updateROS('claudication', v)} />
              </div>
            </div>

            {/* RS */}
            <div>
              <h3 className="text-[13px] font-semibold text-[#30d158] dark:text-[#30d158] mb-2 pb-1.5 border-b border-[#30d158]/10">{t.rs}</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-3">
                <CheckboxField label={t.sob} checked={ros.sob} onChange={v => updateROS('sob', v)} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <TextField label={t.cough} value={ros.cough} onChange={v => updateROS('cough', v)} placeholder={t.phCough} />
                <TextField label={t.sputum} value={ros.sputum} onChange={v => updateROS('sputum', v)} placeholder={t.phSputum} />
                <TextField label={t.hemoptysis} value={ros.hemoptysis} onChange={v => updateROS('hemoptysis', v)} />
                <TextField label={t.wheeze} value={ros.wheeze} onChange={v => updateROS('wheeze', v)} />
                <TextField label={t.stridor} value={ros.stridor} onChange={v => updateROS('stridor', v)} />
              </div>
            </div>

            {/* GI */}
            <div>
              <h3 className="text-[13px] font-semibold text-[#ff9500] dark:text-[#ff9f0a] mb-2 pb-1.5 border-b border-[#ff9500]/10 dark:border-[#ff9f0a]/10">{t.gi}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <TextField label={t.oralUlcers} value={ros.oralUlcers} onChange={v => updateROS('oralUlcers', v)} placeholder={t.phOralUlcers} />
                <TextField label={t.dysphagia} value={ros.dysphagia} onChange={v => updateROS('dysphagia', v)} placeholder={t.phDysphagia} />
                <TextField label={t.vomiting} value={ros.vomiting} onChange={v => updateROS('vomiting', v)} placeholder={t.phVomiting} />
                <TextField label={t.abdominalPain} value={ros.abdominalPain} onChange={v => updateROS('abdominalPain', v)} />
                <TextField label={t.bowelChanges} value={ros.bowelChanges} onChange={v => updateROS('bowelChanges', v)} />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <CheckboxField label={t.nausea} checked={ros.nausea} onChange={v => updateROS('nausea', v)} />
                <CheckboxField label={t.heartburn} checked={ros.heartburn} onChange={v => updateROS('heartburn', v)} />
                <CheckboxField label={t.indigestion} checked={ros.indigestion} onChange={v => updateROS('indigestion', v)} />
                <CheckboxField label={t.diarrhea} checked={ros.diarrhea} onChange={v => updateROS('diarrhea', v)} />
                <CheckboxField label={t.constipation} checked={ros.constipation} onChange={v => updateROS('constipation', v)} />
                <CheckboxField label={t.bloodInStool} checked={ros.bloodInStool} onChange={v => updateROS('bloodInStool', v)} />
              </div>
            </div>

            {/* URO */}
            <div>
              <h3 className="text-[13px] font-semibold text-[#af52de] dark:text-[#bf5af2] mb-2 pb-1.5 border-b border-[#af52de]/10 dark:border-[#bf5af2]/10">{t.uro}</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
                <CheckboxField label={t.frequency} checked={ros.frequency} onChange={v => updateROS('frequency', v)} />
                <CheckboxField label={t.nocturia} checked={ros.nocturia} onChange={v => updateROS('nocturia', v)} />
                <CheckboxField label={t.urgency} checked={ros.urgency} onChange={v => updateROS('urgency', v)} />
                <CheckboxField label={t.dysuria} checked={ros.dysuria} onChange={v => updateROS('dysuria', v)} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <TextField label={t.hematuria} value={ros.hematuria} onChange={v => updateROS('hematuria', v)} placeholder={t.phHematuria} />
                <TextField label={t.incontinence} value={ros.incontinence} onChange={v => updateROS('incontinence', v)} placeholder={t.phIncontinence} />
              </div>
            </div>

            {/* Genital */}
            <div>
              <h3 className="text-[13px] font-semibold text-[#ff2d55] dark:text-[#ff375f] mb-2 pb-1.5 border-b border-[#ff2d55]/10 dark:border-[#ff375f]/10">{t.genital}</h3>
              {p.gender === 'male' ? (
                <div className="grid grid-cols-2 gap-2">
                  <CheckboxField label={t.urethralDischarge} checked={ros.urethralDischarge} onChange={v => updateROS('urethralDischarge', v)} />
                  <CheckboxField label={t.erectileDifficulties} checked={ros.erectileDifficulties} onChange={v => updateROS('erectileDifficulties', v)} />
                </div>
              ) : p.gender === 'female' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <TextField label={t.lmp} value={ros.lmp} onChange={v => updateROS('lmp', v)} />
                  <TextField label={t.vaginalDischarge} value={ros.vaginalDischarge} onChange={v => updateROS('vaginalDischarge', v)} />
                </div>
              ) : (
                <p className="text-[13px] text-[#86868b] dark:text-[#636366] italic">{t.selectGenderNote}</p>
              )}
            </div>

            {/* Endocrine */}
            <div>
              <h3 className="text-[13px] font-semibold text-[#ff9500] dark:text-[#ff9f0a] mb-2 pb-1.5 border-b border-[#ff9500]/10 dark:border-[#ff9f0a]/10">{t.endocrine}</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <TextField label={t.heatColdIntolerance} value={ros.heatColdIntolerance} onChange={v => updateROS('heatColdIntolerance', v)} placeholder={t.phHeatCold} />
                <CheckboxField label={t.excessThirst} checked={ros.excessThirst} onChange={v => updateROS('excessThirst', v)} className="self-end pb-2" />
                <CheckboxField label={t.changeInSweating} checked={ros.changeInSweating} onChange={v => updateROS('changeInSweating', v)} className="self-end pb-2" />
              </div>
            </div>

            {/* MSS */}
            <div>
              <h3 className="text-[13px] font-semibold text-[#34c759] dark:text-[#30d158] mb-2 pb-1.5 border-b border-[#34c759]/10 dark:border-[#30d158]/10">{t.mss}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <TextField label={t.jointPain} value={ros.jointPain} onChange={v => updateROS('jointPain', v)} placeholder={t.phJointPain} />
                <TextField label={t.jointSwelling} value={ros.jointSwelling} onChange={v => updateROS('jointSwelling', v)} />
                <TextField label={t.falls} value={ros.falls} onChange={v => updateROS('falls', v)} placeholder={t.phFalls} />
                <CheckboxField label={t.stiffness} checked={ros.stiffness} onChange={v => updateROS('stiffness', v)} className="self-end pb-2" />
              </div>
            </div>

            {/* Nervous */}
            <div>
              <h3 className="text-[13px] font-semibold text-[#5856d6] dark:text-[#5e5ce6] mb-2 pb-1.5 border-b border-[#5856d6]/10 dark:border-[#5e5ce6]/10">{t.nervous}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <TextField label={t.headache} value={ros.headache} onChange={v => updateROS('headache', v)} placeholder={t.phHeadache} />
                <TextField label={t.dizziness} value={ros.dizziness} onChange={v => updateROS('dizziness', v)} />
                <TextField label={t.fainting} value={ros.fainting} onChange={v => updateROS('fainting', v)} />
                <TextField label={t.fits} value={ros.fits} onChange={v => updateROS('fits', v)} />
                <TextField label={t.alteredSensations} value={ros.alteredSensations} onChange={v => updateROS('alteredSensations', v)} placeholder={t.phAlteredSensations} />
                <TextField label={t.weakness} value={ros.weakness} onChange={v => updateROS('weakness', v)} />
                <TextField label={t.visualDisturbances} value={ros.visualDisturbances} onChange={v => updateROS('visualDisturbances', v)} />
                <TextField label={t.hearingProblems} value={ros.hearingProblems} onChange={v => updateROS('hearingProblems', v)} />
                <TextField label={t.memoryConcentration} value={ros.memoryConcentration} onChange={v => updateROS('memoryConcentration', v)} className="md:col-span-2" />
              </div>
            </div>

            {/* Other */}
            <div>
              <h3 className="text-[13px] font-semibold text-[#86868b] dark:text-[#98989d] mb-2 pb-1.5 border-b border-black/5 dark:border-white/5">{t.other}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <TextField label={t.bleeding} value={ros.bleeding} onChange={v => updateROS('bleeding', v)} />
                <TextField label={t.skinRash} value={ros.skinRash} onChange={v => updateROS('skinRash', v)} />
              </div>
            </div>
          </div>
        </FormSection>

        {/* Past Medical & Surgical History */}
        <FormSection title={t.pmhTitle} icon={<Heart className="w-5 h-5" />}>
          <div className="space-y-3">
            <TextAreaField label={t.chronicIllnesses} value={pmh.chronicIllnesses} onChange={v => updatePMH('chronicIllnesses', v)} placeholder={t.phChronic} />
            <TextField label={t.bloodTransfusions} value={pmh.bloodTransfusions} onChange={v => updatePMH('bloodTransfusions', v)} placeholder={t.phTransfusions} />
            <TextAreaField label={t.previousAdmissions} value={pmh.admissions} onChange={v => updatePMH('admissions', v)} placeholder={t.phAdmissions} />
            <TextAreaField label={t.surgeries} value={pmh.surgeries} onChange={v => updatePMH('surgeries', v)} placeholder={t.phSurgeries} />
          </div>
        </FormSection>

        {/* Drug History */}
        <FormSection title={t.drugHistory} icon={<Pill className="w-5 h-5" />}>
          <div className="space-y-4">
            <div>
              <label className="block text-[13px] font-medium text-[#86868b] dark:text-[#98989d] mb-2">{t.currentMedications}</label>
              <div className="space-y-2">
                {dh.drugs.map((drug, i) => (
                  <div key={i} className="p-3 bg-[#f5f5f7] dark:bg-[#2c2c2e] rounded-xl">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 items-end">
                      <TextField label={t.drugName} value={drug.name} onChange={v => updateDrug(i, 'name', v)} placeholder={t.phDrugName} />
                      <TextField label={t.dose} value={drug.dose} onChange={v => updateDrug(i, 'dose', v)} placeholder={t.phDose} />
                      <TextField label={t.regimen} value={drug.regimen} onChange={v => updateDrug(i, 'regimen', v)} placeholder={t.phRegimen} />
                      <TextField label={t.duration} value={drug.duration} onChange={v => updateDrug(i, 'duration', v)} placeholder={t.phDuration2} />
                      <TextField label={t.indication} value={drug.indication} onChange={v => updateDrug(i, 'indication', v)} placeholder={t.phIndication} />
                      <div className="flex items-end gap-2">
                        <TextField label={t.sideEffects} value={drug.sideEffects} onChange={v => updateDrug(i, 'sideEffects', v)} placeholder={t.phSideEffects} className="flex-1" />
                        <button type="button" onClick={() => removeDrug(i)} className="p-2 text-[#ff3b30] hover:bg-[#ff3b30]/10 rounded-lg mb-0.5">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button type="button" onClick={addDrug} className="flex items-center gap-1 text-[13px] text-[#0071e3] dark:text-[#0a84ff] hover:opacity-80 mt-2">
                <Plus className="w-4 h-4" /> {t.addMedication}
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <TextField label={t.allergies} value={dh.allergies} onChange={v => updateDH('allergies', v)} placeholder={t.phAllergies} />
              <TextField label={t.otcMedications} value={dh.otc} onChange={v => updateDH('otc', v)} placeholder={t.phOTC} />
              <TextField label={t.remediesHerbs} value={dh.remediesHerbs} onChange={v => updateDH('remediesHerbs', v)} />
              <TextField label={t.compliance} value={dh.compliance} onChange={v => updateDH('compliance', v)} placeholder={t.phCompliance} />
            </div>
          </div>
        </FormSection>

        {/* Family History */}
        <FormSection title={t.familyHistory} icon={<Users className="w-5 h-5" />}>
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <TextField label={t.father} value={fh.fatherStatus} onChange={v => updateFH('fatherStatus', v)} placeholder={t.phFather} />
              <TextField label={t.mother} value={fh.motherStatus} onChange={v => updateFH('motherStatus', v)} placeholder={t.phMother} />
            </div>
            <TextAreaField label={t.documentedIllnesses} value={fh.documentedIllnesses} onChange={v => updateFH('documentedIllnesses', v)} placeholder={t.phDocumented} />
            <TextField label={t.similarComplaints} value={fh.similarComplaints} onChange={v => updateFH('similarComplaints', v)} />
          </div>
        </FormSection>

        {/* Social History */}
        <FormSection title={t.socialHistory} icon={<User className="w-5 h-5" />}>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <TextField label={t.exercise} value={sh.exercise} onChange={v => updateSH('exercise', v)} />
              <TextField label={t.diet} value={sh.diet} onChange={v => updateSH('diet', v)} />
              <TextField label={t.pets} value={sh.pets} onChange={v => updateSH('pets', v)} placeholder={t.phPets} />
              <TextField label={t.travel} value={sh.travel} onChange={v => updateSH('travel', v)} />
            </div>

            <div>
              <h3 className="text-[13px] font-semibold text-[#1d1d1f] dark:text-[#e5e5e7] mb-2">{t.smoking}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <SelectField label={t.smokingStatus} value={sh.smoking} onChange={v => updateSH('smoking', v)}
                  options={[
                    { value: 'non-smoker', label: t.nonSmoker },
                    { value: 'smoker', label: t.smoker },
                    { value: 'ex-smoker', label: t.exSmoker },
                    { value: 'passive', label: t.passiveSmoker },
                  ]} />
                {(sh.smoking === 'smoker' || sh.smoking === 'ex-smoker') && (
                  <TextField label={t.details} value={sh.smokingDetails} onChange={v => updateSH('smokingDetails', v)} placeholder={t.phSmokingDetails} />
                )}
              </div>
            </div>

            <div>
              <h3 className="text-[13px] font-semibold text-[#1d1d1f] dark:text-[#e5e5e7] mb-2">{t.alcohol}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <SelectField label={t.smokingStatus} value={sh.alcohol} onChange={v => updateSH('alcohol', v)}
                  options={[
                    { value: 'none', label: t.nonAlcoholic },
                    { value: 'regular', label: t.regularDrinker },
                    { value: 'occasional', label: t.atOccasions },
                  ]} />
                {(sh.alcohol === 'regular' || sh.alcohol === 'occasional') && (
                  <TextField label={t.details} value={sh.alcoholDetails} onChange={v => updateSH('alcoholDetails', v)} placeholder={t.phAlcoholDetails} />
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <TextField label={t.drugAbuse} value={sh.drugAbuse} onChange={v => updateSH('drugAbuse', v)} placeholder={t.phTransfusions} />
              <TextField label={t.vaccination} value={sh.vaccination} onChange={v => updateSH('vaccination', v)} placeholder={t.phVaccination} />
              <TextField label={t.insurance} value={sh.insurance} onChange={v => updateSH('insurance', v)} placeholder={t.phInsurance} />
              <TextField label={t.homeHelp} value={sh.homeHelp} onChange={v => updateSH('homeHelp', v)} />
            </div>
          </div>
        </FormSection>

        {/* Submit Button */}
        <div className="flex justify-center gap-3 py-8">
          <button onClick={handleReset} className="px-5 py-2.5 text-[14px] text-[#86868b] bg-white dark:bg-[#1c1c1e] border border-black/10 dark:border-white/10 rounded-full hover:bg-[#f5f5f7] dark:hover:bg-[#2c2c2e] transition-colors font-medium">
            Reset All
          </button>
          <button onClick={handleSubmit} className="px-7 py-2.5 bg-[#0071e3] text-white rounded-full hover:bg-[#0077ED] transition-colors font-medium flex items-center gap-2 text-[15px]">
            {t.generateReport} <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
