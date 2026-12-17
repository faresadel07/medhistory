import type { MedicalHistoryForm } from '../types/medicalHistory';

export interface SavedCase {
  id: string;
  name: string;
  age: string;
  gender: string;
  chiefComplaint: string;
  savedAt: string;
  data: MedicalHistoryForm;
}

const STORAGE_KEY = 'savedPatientCases';

export function getSavedCases(): SavedCase[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveCase(data: MedicalHistoryForm): SavedCase {
  const cases = getSavedCases();
  const newCase: SavedCase = {
    id: `case-${Date.now()}`,
    name: data.patientProfile.name || 'Unknown Patient',
    age: data.patientProfile.age || '?',
    gender: data.patientProfile.gender || '',
    chiefComplaint: data.chiefComplaint.complaint1 || 'No complaint recorded',
    savedAt: new Date().toISOString(),
    data,
  };
  cases.unshift(newCase);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cases));
  return newCase;
}

export function deleteCase(id: string): void {
  const cases = getSavedCases().filter(c => c.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cases));
}

export function updateCase(id: string, data: MedicalHistoryForm): void {
  const cases = getSavedCases();
  const index = cases.findIndex(c => c.id === id);
  if (index !== -1) {
    cases[index] = {
      ...cases[index],
      name: data.patientProfile.name || 'Unknown Patient',
      age: data.patientProfile.age || '?',
      gender: data.patientProfile.gender || '',
      chiefComplaint: data.chiefComplaint.complaint1 || 'No complaint recorded',
      savedAt: new Date().toISOString(),
      data,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cases));
  }
}
