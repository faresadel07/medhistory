import type { MedicalHistoryForm } from '../types/medicalHistory';

export function generateReport(data: MedicalHistoryForm): string {
  const { patientProfile: p, chiefComplaint: cc, hpi, reviewOfSystems: ros, pastMedicalHistory: pmh, drugHistory: dh, familyHistory: fh, socialHistory: sh } = data;

  let report = '';

  // Patient Profile - only include if there's at least a name or age
  if (p.name || p.age || p.gender) {
    report += `**Patient Profile:**\n`;
    const parts: string[] = [];
    const genderWord = p.gender === 'male' ? 'Mr.' : p.gender === 'female' ? 'Mrs.' : '';
    if (p.name) parts.push(`${genderWord} ${p.name}`);
    if (p.age) parts.push(`a ${p.age} year old`);
    if (p.maritalStatus) parts.push(p.maritalStatus);
    if (p.gender) parts.push(p.gender);
    if (p.livesIn) parts.push(`lives in ${p.livesIn}`);
    report += parts.join(', ');
    if (p.occupation) report += `, works as ${p.occupation}`;
    report += '. ';
    if (p.admittedVia) report += `Admitted via ${p.admittedVia}`;
    if (p.admissionDate) report += ` on ${p.admissionDate}`;
    if (p.admissionTime) report += ` at ${p.admissionTime}`;
    if (p.admittedVia) report += '. ';
    if (p.historyTakenBy) {
      report += `History taken by ${p.historyTakenBy}`;
      if (p.historyDate) report += ` on ${p.historyDate}`;
      if (p.historyTime) report += ` at ${p.historyTime}`;
      report += '.';
    }
    report += '\n\n';
  }

  // Chief Complaint
  if (cc.complaint1 || cc.complaint2 || cc.complaint3) {
    report += `**Chief Complaint:**\n`;
    if (cc.complaint1) report += `1) ${cc.complaint1}${cc.duration1 ? ' for ' + cc.duration1 : ''}\n`;
    if (cc.complaint2) report += `2) ${cc.complaint2}${cc.duration2 ? ' for ' + cc.duration2 : ''}\n`;
    if (cc.complaint3) report += `3) ${cc.complaint3}${cc.duration3 ? ' for ' + cc.duration3 : ''}\n`;
    report += '\n';
  }

  // HPI - only if there's meaningful content
  const hpiHasContent = hpi.site || hpi.onsetType || hpi.character || hpi.duration || hpi.exacerbatedBy || hpi.relievedBy || hpi.severity || hpi.additionalInfo;
  if (hpiHasContent) {
    // Combine all complaints into a single phrase
    const complaints: string[] = [];
    if (cc.complaint1) complaints.push(cc.complaint1);
    if (cc.complaint2) complaints.push(cc.complaint2);
    if (cc.complaint3) complaints.push(cc.complaint3);
    let complaintsText = 'symptoms';
    if (complaints.length === 1) complaintsText = complaints[0];
    else if (complaints.length === 2) complaintsText = `${complaints[0]} and ${complaints[1]}`;
    else if (complaints.length >= 3) complaintsText = `${complaints.slice(0, -1).join(', ')}, and ${complaints[complaints.length - 1]}`;

    report += `**History of Present Illness (HPI):**\n`;
    report += `The patient was doing well until `;
    if (hpi.onsetType === 'sudden') {
      report += `they suddenly developed `;
    } else if (hpi.onsetType === 'gradual') {
      report += `they gradually developed `;
    } else {
      report += `they started experiencing `;
    }
    report += complaintsText;
    if (hpi.site) report += ` in ${hpi.site}`;
    if (hpi.localization) report += ` (${hpi.localization})`;
    report += `. `;

    if (hpi.onsetWhileDoing) report += `The onset occurred while ${hpi.onsetWhileDoing}. `;
    if (hpi.rateOfDevelopment) report += `The rate of development was ${hpi.rateOfDevelopment}. `;
    if (hpi.character) report += `The symptom is described as ${hpi.character} in character. `;
    if (hpi.radiation) report += `It radiates to ${hpi.radiation}. `;

    if (hpi.pattern === 'episodic') {
      report += `It has an episodic pattern`;
      if (hpi.episodeFrequency) report += `, occurring every ${hpi.episodeFrequency}`;
      if (hpi.episodeDuration) report += `, with each episode lasting ${hpi.episodeDuration}`;
      report += `. `;
    } else if (hpi.pattern === 'continuous') {
      report += `It is continuous in pattern. `;
    }

    if (hpi.duration) report += `The total duration since onset is ${hpi.duration}. `;
    if (hpi.progressive) report += `The condition is progressive. `;
    if (hpi.severityChanges) report += `${hpi.severityChanges}. `;
    if (hpi.diurnalVariations) report += `Diurnal variations: ${hpi.diurnalVariations}. `;
    if (hpi.exacerbatedBy) report += `Exacerbated by ${hpi.exacerbatedBy}. `;
    if (hpi.relievedBy) report += `Relieved by ${hpi.relievedBy}. `;
    if (hpi.severity) report += `Severity: ${hpi.severity}/10. `;

    const constitutional: string[] = [];
    if (hpi.fever) constitutional.push('fever');
    if (hpi.chills) constitutional.push('chills');
    if (hpi.rigors) constitutional.push('rigors');
    if (hpi.weightLoss) constitutional.push('weight loss');
    if (hpi.fatigue) constitutional.push('fatigue');
    if (hpi.nightSweating) constitutional.push('night sweating');
    if (constitutional.length > 0) {
      report += `\nAssociated constitutional symptoms: ${constitutional.join(', ')}. `;
    }

    if (hpi.historyOfSimilar) report += `\nHistory of similar complaint: ${hpi.historyOfSimilar}. `;
    if (hpi.additionalInfo) report += `\n${hpi.additionalInfo} `;
    report += '\n\n';
  }

  // Review of Systems - only include systems that have data
  const rosHasContent = ros.wellBeing || ros.chestPain || ros.palpitations || ros.breathlessness ||
    ros.sob || ros.cough || ros.nausea || ros.vomiting || ros.abdominalPain ||
    ros.frequency || ros.dysuria || ros.headache || ros.dizziness || ros.alteredSensations || ros.weakness;

  if (rosHasContent) {
    report += `**Review of Systems (ROS):**\n`;

    // General
    const generalItems: string[] = [];
    if (ros.wellBeing) generalItems.push(`well-being: ${ros.wellBeing}`);
    if (ros.sleep) generalItems.push(`sleep: ${ros.sleep}`);
    if (ros.appetite) generalItems.push(`appetite: ${ros.appetite}`);
    if (ros.mood) generalItems.push(`mood: ${ros.mood}`);
    if (ros.energy) generalItems.push(`energy: ${ros.energy}`);
    if (ros.weightChange) generalItems.push(`weight change: ${ros.weightChange}`);
    if (generalItems.length > 0) report += `*General:* ${generalItems.join(', ')}.\n`;

    // CVS
    const cvsItems: string[] = [];
    if (ros.chestPain) cvsItems.push(`chest pain: ${ros.chestPain}`);
    if (ros.palpitations) cvsItems.push(`palpitations: ${ros.palpitations}`);
    if (ros.breathlessness) cvsItems.push(`breathlessness: ${ros.breathlessness}`);
    if (ros.orthopnea) cvsItems.push(`orthopnea: ${ros.orthopnea}`);
    if (ros.pnd) cvsItems.push(`PND: ${ros.pnd}`);
    if (ros.syncope) cvsItems.push(`syncope: ${ros.syncope}`);
    if (ros.ankleSwelling) cvsItems.push(`ankle swelling: ${ros.ankleSwelling}`);
    if (ros.claudication) cvsItems.push(`claudication: ${ros.claudication}`);
    if (cvsItems.length > 0) report += `*CVS:* ${cvsItems.join('; ')}.\n`;

    // RS
    const rsItems: string[] = [];
    if (ros.sob) rsItems.push('shortness of breath');
    if (ros.cough) rsItems.push(`cough: ${ros.cough}`);
    if (ros.sputum) rsItems.push(`sputum: ${ros.sputum}`);
    if (ros.hemoptysis) rsItems.push(`hemoptysis: ${ros.hemoptysis}`);
    if (ros.wheeze) rsItems.push(`wheeze: ${ros.wheeze}`);
    if (ros.stridor) rsItems.push(`stridor: ${ros.stridor}`);
    if (rsItems.length > 0) report += `*RS:* ${rsItems.join('; ')}.\n`;

    // GI
    const giItems: string[] = [];
    if (ros.oralUlcers) giItems.push(`oral ulcers: ${ros.oralUlcers}`);
    if (ros.dysphagia) giItems.push(`dysphagia: ${ros.dysphagia}`);
    if (ros.nausea) giItems.push('nausea');
    if (ros.vomiting) giItems.push(`vomiting: ${ros.vomiting}`);
    if (ros.heartburn) giItems.push('heartburn');
    if (ros.indigestion) giItems.push('indigestion');
    if (ros.abdominalPain) giItems.push(`abdominal pain: ${ros.abdominalPain}`);
    if (ros.diarrhea) giItems.push('diarrhea');
    if (ros.constipation) giItems.push('constipation');
    if (ros.bloodInStool) giItems.push('blood in stool');
    if (giItems.length > 0) report += `*GI:* ${giItems.join('; ')}.\n`;

    // URO
    const uroItems: string[] = [];
    if (ros.frequency) uroItems.push('frequency');
    if (ros.nocturia) uroItems.push('nocturia');
    if (ros.urgency) uroItems.push('urgency');
    if (ros.dysuria) uroItems.push('dysuria');
    if (ros.hematuria) uroItems.push(`hematuria: ${ros.hematuria}`);
    if (ros.incontinence) uroItems.push(`incontinence: ${ros.incontinence}`);
    if (uroItems.length > 0) report += `*URO:* ${uroItems.join('; ')}.\n`;

    // Genital
    const genItems: string[] = [];
    if (ros.urethralDischarge) genItems.push('urethral discharge');
    if (ros.erectileDifficulties) genItems.push('erectile difficulties');
    if (ros.lmp) genItems.push(`LMP: ${ros.lmp}`);
    if (ros.vaginalDischarge) genItems.push(`vaginal discharge: ${ros.vaginalDischarge}`);
    if (genItems.length > 0) report += `*Genital:* ${genItems.join('; ')}.\n`;

    // Endocrine
    const endoItems: string[] = [];
    if (ros.heatColdIntolerance) endoItems.push(`${ros.heatColdIntolerance} intolerance`);
    if (ros.excessThirst) endoItems.push('excess thirst (polydipsia)');
    if (ros.changeInSweating) endoItems.push('change in sweating');
    if (endoItems.length > 0) report += `*Endocrine:* ${endoItems.join('; ')}.\n`;

    // MSS
    const mssItems: string[] = [];
    if (ros.jointPain) mssItems.push(`joint pain: ${ros.jointPain}`);
    if (ros.stiffness) mssItems.push('stiffness');
    if (ros.jointSwelling) mssItems.push(`joint swelling: ${ros.jointSwelling}`);
    if (ros.falls) mssItems.push(`falls: ${ros.falls}`);
    if (mssItems.length > 0) report += `*MSS:* ${mssItems.join('; ')}.\n`;

    // Nervous
    const nervItems: string[] = [];
    if (ros.headache) nervItems.push(`headache: ${ros.headache}`);
    if (ros.dizziness) nervItems.push(`dizziness: ${ros.dizziness}`);
    if (ros.fainting) nervItems.push(`fainting: ${ros.fainting}`);
    if (ros.fits) nervItems.push(`fits: ${ros.fits}`);
    if (ros.alteredSensations) nervItems.push(`altered sensations: ${ros.alteredSensations}`);
    if (ros.weakness) nervItems.push(`weakness: ${ros.weakness}`);
    if (ros.visualDisturbances) nervItems.push(`visual disturbances: ${ros.visualDisturbances}`);
    if (ros.hearingProblems) nervItems.push(`hearing problems: ${ros.hearingProblems}`);
    if (ros.memoryConcentration) nervItems.push(`memory/concentration: ${ros.memoryConcentration}`);
    if (nervItems.length > 0) report += `*Nervous:* ${nervItems.join('; ')}.\n`;

    // Other
    const otherItems: string[] = [];
    if (ros.bleeding) otherItems.push(`bleeding: ${ros.bleeding}`);
    if (ros.skinRash) otherItems.push(`skin rash: ${ros.skinRash}`);
    if (otherItems.length > 0) report += `*Other:* ${otherItems.join('; ')}.\n`;

    report += '\n';
  }

  // Past Medical & Surgical History
  if (pmh.chronicIllnesses || pmh.bloodTransfusions || pmh.admissions || pmh.surgeries) {
    report += `**Past Medical History:**\n`;
    if (pmh.chronicIllnesses) report += `Chronic illnesses: ${pmh.chronicIllnesses}\n`;
    if (pmh.bloodTransfusions) report += `Blood transfusions: ${pmh.bloodTransfusions}\n`;
    if (pmh.admissions) report += `Previous admissions: ${pmh.admissions}\n`;
    if (pmh.surgeries) report += `\n**Past Surgical History:**\n${pmh.surgeries}\n`;
    report += '\n';
  }

  // Drug History
  const activeDrugs = dh.drugs.filter(d => d.name);
  if (activeDrugs.length > 0 || dh.allergies || dh.otc || dh.remediesHerbs) {
    report += `**Drug History:**\n`;
    if (activeDrugs.length > 0) {
      report += `| Drug Name | Dose | Regimen | Duration | Indication | Side Effects |\n`;
      report += `|-----------|------|---------|----------|------------|--------------|\n`;
      activeDrugs.forEach(d => {
        report += `| ${d.name} | ${d.dose || '-'} | ${d.regimen || '-'} | ${d.duration || '-'} | ${d.indication || '-'} | ${d.sideEffects || '-'} |\n`;
      });
    }
    if (dh.allergies) report += `\nAllergies: ${dh.allergies}\n`;
    if (dh.otc) report += `OTC: ${dh.otc}\n`;
    if (dh.remediesHerbs) report += `Remedies/Herbs: ${dh.remediesHerbs}\n`;
    if (dh.compliance) report += `Compliance: ${dh.compliance}\n`;
    report += '\n';
  }

  // Family History
  if (fh.fatherStatus || fh.motherStatus || fh.documentedIllnesses || fh.similarComplaints) {
    report += `**Family History:**\n`;
    if (fh.fatherStatus) report += `Father: ${fh.fatherStatus}\n`;
    if (fh.motherStatus) report += `Mother: ${fh.motherStatus}\n`;
    if (fh.documentedIllnesses) report += `Documented illnesses: ${fh.documentedIllnesses}\n`;
    if (fh.similarComplaints) report += `Similar complaints: ${fh.similarComplaints}\n`;
    report += '\n';
  }

  // Social History
  const shHasContent = sh.exercise || sh.diet || sh.pets || sh.travel || sh.smoking || sh.alcohol || sh.drugAbuse || sh.vaccination || sh.insurance || sh.homeHelp;
  if (shHasContent) {
    report += `**Social History:**\n`;
    if (sh.exercise) report += `Exercise: ${sh.exercise}. `;
    if (sh.diet) report += `Diet: ${sh.diet}. `;
    if (sh.pets) report += `Pets: ${sh.pets}. `;
    if (sh.travel) report += `Travel: ${sh.travel}. `;
    if (sh.exercise || sh.diet || sh.pets || sh.travel) report += '\n';

    if (sh.smoking === 'smoker') report += `Smoker${sh.smokingDetails ? ': ' + sh.smokingDetails : ''}.\n`;
    else if (sh.smoking === 'ex-smoker') report += `Ex-smoker${sh.smokingDetails ? ': ' + sh.smokingDetails : ''}.\n`;
    else if (sh.smoking === 'passive') report += `Passive smoker.\n`;
    else if (sh.smoking === 'non-smoker') report += `Non-smoker.\n`;

    if (sh.alcohol === 'none') report += `Non-alcoholic.\n`;
    else if (sh.alcohol) report += `Alcohol: ${sh.alcohol}${sh.alcoholDetails ? ' - ' + sh.alcoholDetails : ''}.\n`;

    if (sh.drugAbuse) report += `Drug abuse: ${sh.drugAbuse}.\n`;
    if (sh.vaccination) report += `Vaccination: ${sh.vaccination}.\n`;
    if (sh.insurance) report += `Insurance: ${sh.insurance}.\n`;
    if (sh.homeHelp) report += `Home help: ${sh.homeHelp}.\n`;
  }

  if (!report.trim()) {
    report = 'No data entered yet. Please fill in the form to generate a report.';
  }

  return report;
}

export function generateDifferentialDiagnosis(data: MedicalHistoryForm): string {
  const { chiefComplaint: cc, hpi, patientProfile: p, reviewOfSystems: ros, pastMedicalHistory: pmh, familyHistory: fh } = data;

  if (!cc.complaint1 && !hpi.site && !hpi.character) {
    return 'Please fill in at least the chief complaint or HPI to generate a differential diagnosis.';
  }

  let analysis = `## Differential Diagnosis Analysis\n\n`;
  analysis += `**Based on the following key findings:**\n`;
  if (p.age || p.gender) analysis += `- **Patient:** ${p.age || '?'} year old ${p.gender || '?'}\n`;
  if (cc.complaint1) analysis += `- **Chief Complaint:** ${cc.complaint1}${cc.duration1 ? ' for ' + cc.duration1 : ''}\n`;
  if (hpi.site) analysis += `- **Site:** ${hpi.site}\n`;
  if (hpi.character) analysis += `- **Character:** ${hpi.character}\n`;
  if (hpi.radiation) analysis += `- **Radiation:** ${hpi.radiation}\n`;
  if (hpi.onsetType) analysis += `- **Onset:** ${hpi.onsetType}\n`;
  if (hpi.pattern) analysis += `- **Pattern:** ${hpi.pattern}\n`;
  if (hpi.exacerbatedBy) analysis += `- **Exacerbated by:** ${hpi.exacerbatedBy}\n`;
  if (hpi.relievedBy) analysis += `- **Relieved by:** ${hpi.relievedBy}\n`;

  const constitutional: string[] = [];
  if (hpi.fever) constitutional.push('fever');
  if (hpi.chills) constitutional.push('chills');
  if (hpi.weightLoss) constitutional.push('weight loss');
  if (hpi.fatigue) constitutional.push('fatigue');
  if (hpi.nightSweating) constitutional.push('night sweating');
  if (constitutional.length > 0) analysis += `- **Constitutional:** ${constitutional.join(', ')}\n`;

  const rosPositives: string[] = [];
  if (ros.chestPain) rosPositives.push(`chest pain: ${ros.chestPain}`);
  if (ros.sob) rosPositives.push('SOB');
  if (ros.cough) rosPositives.push(`cough: ${ros.cough}`);
  if (ros.jointPain) rosPositives.push(`joint pain: ${ros.jointPain}`);
  if (ros.headache) rosPositives.push(`headache: ${ros.headache}`);
  if (ros.alteredSensations) rosPositives.push(`altered sensations: ${ros.alteredSensations}`);
  if (ros.weakness) rosPositives.push(`weakness: ${ros.weakness}`);
  if (rosPositives.length > 0) analysis += `- **ROS positives:** ${rosPositives.join('; ')}\n`;

  if (pmh.chronicIllnesses) analysis += `- **PMH:** ${pmh.chronicIllnesses}\n`;
  if (fh.documentedIllnesses) analysis += `- **Family Hx:** ${fh.documentedIllnesses}\n`;

  analysis += `\n---\n\n`;
  analysis += `> **Note:** This is an AI-assisted analysis for **educational purposes only**. It is NOT a substitute for clinical judgment, physical examination, and investigations.\n\n`;
  analysis += `To get a detailed AI-powered differential diagnosis, connect this app to Claude API by adding your API key in Settings.\n`;

  return analysis;
}
