import { useMemo } from 'react';
import { CheckCircle, Circle, AlertTriangle } from 'lucide-react';
import type { MedicalHistoryForm } from '../types/medicalHistory';

interface CheckItem {
  label: string;
  section: string;
  check: (data: MedicalHistoryForm) => boolean;
  critical?: boolean;
}

const checklistItems: CheckItem[] = [
  { label: 'Patient name recorded', section: 'Profile', check: d => !!d.patientProfile.name },
  { label: 'Age documented', section: 'Profile', check: d => !!d.patientProfile.age },
  { label: 'Gender selected', section: 'Profile', check: d => !!d.patientProfile.gender },
  { label: 'Marital status recorded', section: 'Profile', check: d => !!d.patientProfile.maritalStatus },
  { label: 'Residence noted', section: 'Profile', check: d => !!d.patientProfile.livesIn },
  { label: 'Occupation documented', section: 'Profile', check: d => !!d.patientProfile.occupation },
  { label: 'Admission details filled', section: 'Profile', check: d => !!d.patientProfile.admittedVia && !!d.patientProfile.admissionDate },
  { label: 'Historian identified', section: 'Profile', check: d => !!d.patientProfile.historyTakenBy },
  { label: 'Chief complaint documented', section: 'Chief Complaint', check: d => !!d.chiefComplaint.complaint1, critical: true },
  { label: 'Duration of chief complaint', section: 'Chief Complaint', check: d => !!d.chiefComplaint.duration1, critical: true },
  { label: 'Site of complaint identified', section: 'HPI', check: d => !!d.hpi.site, critical: true },
  { label: 'Onset type (gradual/sudden)', section: 'HPI', check: d => !!d.hpi.onsetType, critical: true },
  { label: 'Character described', section: 'HPI', check: d => !!d.hpi.character, critical: true },
  { label: 'Radiation assessed', section: 'HPI', check: d => !!d.hpi.radiation },
  { label: 'Constitutional symptoms asked', section: 'HPI', check: d => d.hpi.fever || d.hpi.chills || d.hpi.rigors || d.hpi.weightLoss || d.hpi.fatigue || d.hpi.nightSweating || !!d.hpi.otherConstitutional || !!d.hpi.additionalInfo },
  { label: 'Duration recorded', section: 'HPI', check: d => !!d.hpi.duration, critical: true },
  { label: 'Pattern (episodic/continuous)', section: 'HPI', check: d => !!d.hpi.pattern },
  { label: 'Exacerbating factors', section: 'HPI', check: d => !!d.hpi.exacerbatedBy, critical: true },
  { label: 'Relieving factors', section: 'HPI', check: d => !!d.hpi.relievedBy, critical: true },
  { label: 'Severity rated (0-10)', section: 'HPI', check: d => !!d.hpi.severity, critical: true },
  { label: 'Similar complaints history', section: 'HPI', check: d => !!d.hpi.historyOfSimilar },
  { label: 'General well-being assessed', section: 'ROS', check: d => !!d.reviewOfSystems.wellBeing },
  { label: 'CVS symptoms reviewed', section: 'ROS', check: d => !!d.reviewOfSystems.chestPain || !!d.reviewOfSystems.palpitations || !!d.reviewOfSystems.breathlessness },
  { label: 'Respiratory symptoms reviewed', section: 'ROS', check: d => !!d.reviewOfSystems.cough || d.reviewOfSystems.sob || !!d.reviewOfSystems.wheeze },
  { label: 'GI symptoms reviewed', section: 'ROS', check: d => !!d.reviewOfSystems.abdominalPain || d.reviewOfSystems.nausea || !!d.reviewOfSystems.vomiting || !!d.reviewOfSystems.dysphagia },
  { label: 'Urological symptoms reviewed', section: 'ROS', check: d => d.reviewOfSystems.frequency || d.reviewOfSystems.dysuria || !!d.reviewOfSystems.hematuria },
  { label: 'Nervous system reviewed', section: 'ROS', check: d => !!d.reviewOfSystems.headache || !!d.reviewOfSystems.dizziness || !!d.reviewOfSystems.alteredSensations || !!d.reviewOfSystems.weakness },
  { label: 'Past medical history asked', section: 'PMH', check: d => !!d.pastMedicalHistory.chronicIllnesses, critical: true },
  { label: 'Surgical history documented', section: 'PMH', check: d => !!d.pastMedicalHistory.surgeries },
  { label: 'Current medications listed', section: 'Drug Hx', check: d => d.drugHistory.drugs.some(drug => !!drug.name), critical: true },
  { label: 'Allergies asked', section: 'Drug Hx', check: d => !!d.drugHistory.allergies, critical: true },
  { label: 'Compliance assessed', section: 'Drug Hx', check: d => !!d.drugHistory.compliance },
  { label: 'Father\'s health status', section: 'Family Hx', check: d => !!d.familyHistory.fatherStatus },
  { label: 'Mother\'s health status', section: 'Family Hx', check: d => !!d.familyHistory.motherStatus },
  { label: 'Smoking status asked', section: 'Social Hx', check: d => !!d.socialHistory.smoking, critical: true },
  { label: 'Alcohol history asked', section: 'Social Hx', check: d => !!d.socialHistory.alcohol },
];

export default function OsceChecklist({ data }: { data: MedicalHistoryForm }) {
  const results = useMemo(() => checklistItems.map(item => ({ ...item, passed: item.check(data) })), [data]);

  const totalPassed = results.filter(r => r.passed).length;
  const total = results.length;
  const criticalMissed = results.filter(r => !r.passed && r.critical);
  const percentage = Math.round((totalPassed / total) * 100);

  const getColor = () => {
    if (percentage >= 80) return { text: '#34c759', bg: '#34c759' };
    if (percentage >= 60) return { text: '#ff9500', bg: '#ff9500' };
    return { text: '#ff3b30', bg: '#ff3b30' };
  };
  const color = getColor();

  const sections = [...new Set(checklistItems.map(i => i.section))];

  return (
    <div className="space-y-3">
      {/* Score */}
      <div className="text-center p-6 bg-white dark:bg-[#1c1c1e] rounded-2xl border border-black/5 dark:border-white/5">
        <div className="text-[40px] font-bold tracking-tight" style={{ color: color.text }}>{percentage}%</div>
        <div className="text-[13px] text-[#86868b] mt-1">{totalPassed} of {total} items completed</div>
        <div className="w-full h-2 bg-[#f5f5f7] dark:bg-[#2c2c2e] rounded-full mt-3 overflow-hidden">
          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${percentage}%`, backgroundColor: color.bg }} />
        </div>
      </div>

      {/* Critical Missed */}
      {criticalMissed.length > 0 && (
        <div className="p-4 bg-[#ff3b30]/5 dark:bg-[#ff453a]/5 border border-[#ff3b30]/15 dark:border-[#ff453a]/15 rounded-2xl">
          <h3 className="text-[13px] font-semibold text-[#ff3b30] dark:text-[#ff453a] flex items-center gap-1.5 mb-2">
            <AlertTriangle className="w-4 h-4" /> {criticalMissed.length} Critical Items Missing
          </h3>
          <ul className="space-y-1">
            {criticalMissed.map((item, i) => (
              <li key={i} className="text-[13px] text-[#ff3b30]/80 dark:text-[#ff453a]/80 flex items-center gap-1.5">
                <Circle className="w-3 h-3 shrink-0" /> {item.label}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Sections */}
      {sections.map(section => {
        const sectionItems = results.filter(r => r.section === section);
        const sectionPassed = sectionItems.filter(r => r.passed).length;
        return (
          <div key={section} className="bg-white dark:bg-[#1c1c1e] rounded-2xl border border-black/5 dark:border-white/5 p-4">
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-[14px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">{section}</h3>
              <span className="text-[12px] text-[#86868b] bg-[#f5f5f7] dark:bg-[#2c2c2e] px-2 py-0.5 rounded-full">{sectionPassed}/{sectionItems.length}</span>
            </div>
            <div className="space-y-1">
              {sectionItems.map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 py-1">
                  {item.passed ? (
                    <CheckCircle className="w-[18px] h-[18px] text-[#34c759] dark:text-[#30d158] shrink-0" />
                  ) : (
                    <Circle className={`w-[18px] h-[18px] shrink-0 ${item.critical ? 'text-[#ff3b30] dark:text-[#ff453a]' : 'text-[#d1d1d6] dark:text-[#48484a]'}`} />
                  )}
                  <span className={`text-[13px] ${item.passed ? 'text-[#1d1d1f] dark:text-[#e5e5e7]' : 'text-[#86868b] dark:text-[#636366]'}`}>
                    {item.label}
                    {item.critical && !item.passed && <span className="text-[11px] text-[#ff3b30] dark:text-[#ff453a] ml-1">(critical)</span>}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
