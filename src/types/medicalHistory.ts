export interface PatientProfile {
  name: string;
  age: string;
  gender: 'male' | 'female' | '';
  maritalStatus: 'single' | 'married' | 'divorced' | 'widow' | '';
  livesIn: string;
  occupation: string;
  admittedVia: 'ER' | 'outpatient clinic' | 'referral' | '';
  admissionDate: string;
  admissionTime: string;
  historyTakenBy: string;
  historyDate: string;
  historyTime: string;
}

export interface ChiefComplaint {
  complaint1: string;
  duration1: string;
  complaint2: string;
  duration2: string;
  complaint3: string;
  duration3: string;
}

export interface HPI {
  site: string;
  localization: 'localized' | 'generalized' | '';
  onsetType: 'gradual' | 'sudden' | '';
  onsetWhileDoing: string;
  rateOfDevelopment: string;
  character: string;
  radiation: string;
  // Constitutional symptoms
  fever: boolean;
  chills: boolean;
  rigors: boolean;
  weightLoss: boolean;
  fatigue: boolean;
  nightSweating: boolean;
  otherConstitutional: string;
  // Timing
  duration: string;
  pattern: 'episodic' | 'continuous' | '';
  episodeDuration: string;
  episodeFrequency: string;
  progressive: boolean;
  severityChanges: string;
  diurnalVariations: string;
  // Aggravating/Relieving
  exacerbatedBy: string;
  relievedBy: string;
  severity: string;
  // History
  historyOfSimilar: string;
  // Additional info
  additionalInfo: string;
}

export interface ReviewOfSystems {
  // General
  wellBeing: string;
  sleep: string;
  appetite: string;
  mood: string;
  energy: string;
  weightChange: string;
  // CVS
  chestPain: string;
  palpitations: string;
  breathlessness: string;
  orthopnea: string;
  pnd: string;
  syncope: string;
  ankleSwelling: string;
  claudication: string;
  // RS
  sob: boolean;
  cough: string;
  sputum: string;
  hemoptysis: string;
  wheeze: string;
  stridor: string;
  // GI
  oralUlcers: string;
  dysphagia: string;
  nausea: boolean;
  vomiting: string;
  heartburn: boolean;
  indigestion: boolean;
  abdominalPain: string;
  bowelChanges: string;
  diarrhea: boolean;
  constipation: boolean;
  bloodInStool: boolean;
  // URO
  frequency: boolean;
  nocturia: boolean;
  urgency: boolean;
  dysuria: boolean;
  hematuria: string;
  incontinence: string;
  // Genital
  urethralDischarge: boolean;
  erectileDifficulties: boolean;
  lmp: string;
  vaginalDischarge: string;
  // Endocrine
  heatColdIntolerance: string;
  excessThirst: boolean;
  changeInSweating: boolean;
  // MSS
  jointPain: string;
  stiffness: boolean;
  jointSwelling: string;
  falls: string;
  // Nervous
  headache: string;
  dizziness: string;
  fainting: string;
  fits: string;
  alteredSensations: string;
  weakness: string;
  visualDisturbances: string;
  hearingProblems: string;
  memoryConcentration: string;
  // Other
  bleeding: string;
  skinRash: string;
}

export interface PastMedicalHistory {
  chronicIllnesses: string;
  bloodTransfusions: string;
  admissions: string;
  surgeries: string;
}

export interface DrugHistory {
  drugs: {
    name: string;
    dose: string;
    regimen: string;
    duration: string;
    indication: string;
    sideEffects: string;
  }[];
  allergies: string;
  otc: string;
  remediesHerbs: string;
  compliance: string;
}

export interface FamilyHistory {
  fatherStatus: string;
  motherStatus: string;
  documentedIllnesses: string;
  similarComplaints: string;
}

export interface SocialHistory {
  exercise: string;
  diet: string;
  pets: string;
  travel: string;
  smoking: 'smoker' | 'ex-smoker' | 'non-smoker' | 'passive' | '';
  smokingDetails: string;
  alcohol: 'none' | 'regular' | 'occasional' | '';
  alcoholDetails: string;
  drugAbuse: string;
  vaccination: string;
  insurance: string;
  homeHelp: string;
}

export interface MedicalHistoryForm {
  patientProfile: PatientProfile;
  chiefComplaint: ChiefComplaint;
  hpi: HPI;
  reviewOfSystems: ReviewOfSystems;
  pastMedicalHistory: PastMedicalHistory;
  drugHistory: DrugHistory;
  familyHistory: FamilyHistory;
  socialHistory: SocialHistory;
}

export const initialFormData: MedicalHistoryForm = {
  patientProfile: {
    name: '', age: '', gender: '', maritalStatus: '', livesIn: '',
    occupation: '', admittedVia: '', admissionDate: '', admissionTime: '',
    historyTakenBy: '', historyDate: '', historyTime: '',
  },
  chiefComplaint: {
    complaint1: '', duration1: '', complaint2: '', duration2: '',
    complaint3: '', duration3: '',
  },
  hpi: {
    site: '', localization: '', onsetType: '', onsetWhileDoing: '',
    rateOfDevelopment: '', character: '', radiation: '',
    fever: false, chills: false, rigors: false, weightLoss: false,
    fatigue: false, nightSweating: false, otherConstitutional: '',
    duration: '', pattern: '', episodeDuration: '', episodeFrequency: '',
    progressive: false, severityChanges: '', diurnalVariations: '',
    exacerbatedBy: '', relievedBy: '', severity: '',
    historyOfSimilar: '', additionalInfo: '',
  },
  reviewOfSystems: {
    wellBeing: '', sleep: '', appetite: '', mood: '', energy: '', weightChange: '',
    chestPain: '', palpitations: '', breathlessness: '', orthopnea: '', pnd: '',
    syncope: '', ankleSwelling: '', claudication: '',
    sob: false, cough: '', sputum: '', hemoptysis: '', wheeze: '', stridor: '',
    oralUlcers: '', dysphagia: '', nausea: false, vomiting: '', heartburn: false,
    indigestion: false, abdominalPain: '', bowelChanges: '', diarrhea: false,
    constipation: false, bloodInStool: false,
    frequency: false, nocturia: false, urgency: false, dysuria: false,
    hematuria: '', incontinence: '',
    urethralDischarge: false, erectileDifficulties: false, lmp: '', vaginalDischarge: '',
    heatColdIntolerance: '', excessThirst: false, changeInSweating: false,
    jointPain: '', stiffness: false, jointSwelling: '', falls: '',
    headache: '', dizziness: '', fainting: '', fits: '', alteredSensations: '',
    weakness: '', visualDisturbances: '', hearingProblems: '', memoryConcentration: '',
    bleeding: '', skinRash: '',
  },
  pastMedicalHistory: {
    chronicIllnesses: '', bloodTransfusions: '', admissions: '', surgeries: '',
  },
  drugHistory: {
    drugs: [{ name: '', dose: '', regimen: '', duration: '', indication: '', sideEffects: '' }],
    allergies: '', otc: '', remediesHerbs: '', compliance: '',
  },
  familyHistory: {
    fatherStatus: '', motherStatus: '', documentedIllnesses: '', similarComplaints: '',
  },
  socialHistory: {
    exercise: '', diet: '', pets: '', travel: '',
    smoking: '', smokingDetails: '', alcohol: '', alcoholDetails: '',
    drugAbuse: '', vaccination: '', insurance: '', homeHelp: '',
  },
};
