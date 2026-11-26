import { FhirClinicalRecord } from '../types';

export const INITIAL_FHIR_RECORDS: FhirClinicalRecord[] = [
  // Rajesh Kumar records
  {
    id: 'FHIR_REC_001',
    patientId: 'PAT_RAJESH_01',
    hospitalId: 'HOSP_AIIMS_DEL',
    hospitalName: 'AIIMS New Delhi',
    resourceType: 'Procedure',
    date: '2023-11-18',
    doctorName: 'Prof. Dr. Balram Airan, MD, DM Cardiology',
    department: 'Department of Cardiology & Interventional Cath Lab',
    title: 'Coronary Angiography & Drug-Eluting Stent (DES) Implantation',
    summary: '95% eccentric critical stenosis in proximal LAD successfully stented with Xience Sierra 3.0x28mm. Good TIMI III flow achieved.',
    details: {
      category: 'Invasive Cardiovascular Intervention',
      findings: 'LAD proximal lesion treated. Left Circumflex and Right Coronary normal. Post-dilatation at 16 atm. Patient placed on Dual Antiplatelet Therapy (DAPT) with Ticagrelor 90mg BD + Ecosprin 75mg OD.',
      clinicalNotes: 'Avoid premature discontinuation of Ticagrelor to prevent fatal stent thrombosis.'
    },
    fhirJson: {
      resourceType: 'Procedure',
      id: 'proc-aiims-lad-2023',
      status: 'completed',
      code: {
        coding: [{ system: 'http://snomed.info/sct', code: '415070008', display: 'Percutaneous coronary intervention with stent' }]
      },
      performedDateTime: '2023-11-18T10:30:00+05:30',
      performer: [{ actor: { display: 'Prof. Dr. Balram Airan, DM Cardiology' } }],
      focalDevice: [{ action: { text: 'implanted' }, manipulated: { display: 'Xience Sierra 3.0x28mm DES' } }]
    }
  },
  {
    id: 'FHIR_REC_002',
    patientId: 'PAT_RAJESH_01',
    hospitalId: 'HOSP_AIIMS_DEL',
    hospitalName: 'AIIMS New Delhi',
    resourceType: 'AllergyIntolerance',
    date: '2021-04-14',
    doctorName: 'Dr. Vivek Gupta, MD Internal Medicine',
    department: 'Acute Medical Triage / ICU',
    title: 'Severe Anaphylactic Reaction to Ampicillin / Penicillin',
    summary: 'Patient developed respiratory arrest and profound circulatory collapse within 8 minutes of IV Ampicillin. Adrenaline 0.5mg IM + IV Hydrocortisone given. Strict lifetime contraindication.',
    details: {
      category: 'Drug Allergy - Critical Life Threat',
      clinicalNotes: 'Cross-reactivity warning with all beta-lactam penicillins and 1st generation cephalosporins. Resuscitation bay alert flag set.'
    },
    fhirJson: {
      resourceType: 'AllergyIntolerance',
      id: 'alg-aiims-pen-2021',
      clinicalStatus: { coding: [{ system: 'http://terminology.hl7.org/CodeSystem/allergyintolerance-clinical', code: 'active' }] },
      verificationStatus: { coding: [{ system: 'http://terminology.hl7.org/CodeSystem/allergyintolerance-verification', code: 'confirmed' }] },
      type: 'allergy',
      category: ['medication'],
      criticality: 'high',
      substance: { text: 'Penicillins and related beta-lactam antibiotics' }
    }
  },
  {
    id: 'FHIR_REC_003',
    patientId: 'PAT_RAJESH_01',
    hospitalId: 'HOSP_APOLLO_BLR',
    hospitalName: 'Apollo Hospitals Bannerghatta',
    resourceType: 'DiagnosticReport',
    date: '2026-09-12',
    doctorName: 'Dr. Sudha Chandran, MD, DM Endocrinology',
    department: 'Diabetology & Metabolic Disorders',
    title: 'Comprehensive Diabetic & Renal Profile',
    summary: 'HbA1c elevated at 8.8% indicating sub-optimal glycemic control. Serum Creatinine borderline normal at 1.18 mg/dL with microalbuminuria.',
    details: {
      category: 'Laboratory Pathology',
      labResults: [
        { test: 'Glycated Hemoglobin (HbA1c)', value: '8.8', unit: '%', range: '< 5.7', flag: 'HIGH' },
        { test: 'Fasting Plasma Glucose', value: '184', unit: 'mg/dL', range: '70 - 100', flag: 'HIGH' },
        { test: 'Post Prandial Glucose (2h)', value: '268', unit: 'mg/dL', range: '< 140', flag: 'HIGH' },
        { test: 'Serum Creatinine', value: '1.18', unit: 'mg/dL', range: '0.7 - 1.2', flag: 'NORMAL' },
        { test: 'Estimated GFR (CKD-EPI)', value: '78', unit: 'mL/min/1.73m²', range: '> 90', flag: 'LOW' },
        { test: 'Serum Potassium (K+)', value: '4.4', unit: 'mEq/L', range: '3.5 - 5.1', flag: 'NORMAL' }
      ]
    },
    fhirJson: {
      resourceType: 'DiagnosticReport',
      id: 'diag-apollo-lab-2026',
      status: 'final',
      category: [{ coding: [{ system: 'http://terminology.hl7.org/CodeSystem/v2-0074', code: 'LAB' }] }],
      code: { text: 'Diabetic & Renal Function Panel' },
      effectiveDateTime: '2026-09-12T09:15:00+05:30'
    }
  },

  // Priya Sharma records
  {
    id: 'FHIR_REC_004',
    patientId: 'PAT_PRIYA_02',
    hospitalId: 'HOSP_FORTIS_GGN',
    hospitalName: 'Fortis Memorial Research Institute',
    resourceType: 'Encounter',
    date: '2026-10-02',
    doctorName: 'Dr. Sunita Mittal, MD, DNB Obstetrics & Gynecology',
    department: 'Maternal Fetal Medicine',
    title: 'Second Trimester Obstetric Anomaly Scan & High-Risk Antenatal Assessment',
    summary: 'Single live fetus at 28 weeks 3 days. Estimated fetal weight 1180 grams. Placenta anterior, grade II maturity, clear of internal os. Amniotic fluid index 14 cm (normal).',
    details: {
      category: 'Obstetric Ultrasound & Clinical Encounter',
      clinicalNotes: 'Blood group O-Negative. Anti-D immunoglobulin (RhoGAM 300mcg) administered at 28 weeks. Maternal asthma managed with budesonide turbuhaler. Fetal heart rate baseline 142 bpm.'
    },
    fhirJson: {
      resourceType: 'Encounter',
      id: 'enc-fortis-ob-28w',
      status: 'finished',
      class: { system: 'http://terminology.hl7.org/CodeSystem/v3-ActCode', code: 'AMB', display: 'ambulatory' },
      reasonCode: [{ text: 'Routine 28-week high-risk antenatal evaluation with O-Rh Negative maternal status' }]
    }
  },
  {
    id: 'FHIR_REC_005',
    patientId: 'PAT_PRIYA_02',
    hospitalId: 'HOSP_FORTIS_GGN',
    hospitalName: 'Fortis Memorial Research Institute',
    resourceType: 'DiagnosticReport',
    date: '2026-07-15',
    doctorName: 'Dr. Manoj Goel, MD, DNB Pulmonology',
    department: 'Department of Pulmonary & Sleep Medicine',
    title: 'Pulmonary Function Test (Spirometry)',
    summary: 'Moderate reversible airway obstruction noted. FEV1/FVC ratio 68%, post-bronchodilator improvement of 18% (290ml). Consistent with active bronchial asthma.',
    details: {
      category: 'Cardiopulmonary Diagnostics',
      labResults: [
        { test: 'FEV1 (Pre-bronchodilator)', value: '1.82', unit: 'L', range: '2.50 - 3.20', flag: 'LOW' },
        { test: 'FEV1 / FVC Ratio', value: '68', unit: '%', range: '75 - 85', flag: 'LOW' },
        { test: 'Post-Bronchodilator Reversibility', value: '+18.4', unit: '%', range: '< 12.0', flag: 'HIGH' },
        { test: 'Peak Expiratory Flow Rate (PEFR)', value: '310', unit: 'L/min', range: '400 - 520', flag: 'LOW' }
      ]
    },
    fhirJson: {
      resourceType: 'DiagnosticReport',
      id: 'diag-fortis-pft',
      status: 'final',
      code: { text: 'Spirometry with Pre & Post Bronchodilator response' }
    }
  },

  // Vikramaditya Patil records
  {
    id: 'FHIR_REC_006',
    patientId: 'PAT_VIKRAM_03',
    hospitalId: 'HOSP_NARAYANA_BLR',
    hospitalName: 'Narayana Institute of Cardiac Sciences',
    resourceType: 'Procedure',
    date: '2021-04-12',
    doctorName: 'Dr. Devi Prasad Shetty, MS, FRCS',
    department: 'Department of Cardiothoracic & Vascular Surgery',
    title: 'Mechanical Mitral Valve Replacement (MVR)',
    summary: 'Severe rheumatic mitral regurgitation with ruptured chordae tendineae. Under cardiopulmonary bypass, native mitral valve excised and 29mm St. Jude Medical Regent bileaflet mechanical valve seated.',
    details: {
      category: 'Cardiothoracic Surgery',
      findings: 'Successful implantation. Transesophageal echocardiography confirmed trace physiological jet, zero paravalvular leak. Mean gradient 3.2 mmHg. Strict lifetime anticoagulation with Warfarin.',
      clinicalNotes: 'PATIENT HAS BOMBAY (hh) BLOOD GROUP PHENOTYPE. Blood bank verified autologous units reserved during surgery.'
    },
    fhirJson: {
      resourceType: 'Procedure',
      id: 'proc-nics-mvr-2021',
      status: 'completed',
      code: { text: 'Replacement of mitral valve using mechanical prosthesis' },
      focalDevice: [{ manipulated: { display: 'St. Jude Regent 29mm Mechanical Valve' } }]
    }
  },
  {
    id: 'FHIR_REC_007',
    patientId: 'PAT_VIKRAM_03',
    hospitalId: 'HOSP_APOLLO_BLR',
    hospitalName: 'Apollo Hospitals Bannerghatta',
    resourceType: 'DiagnosticReport',
    date: '2026-10-24',
    doctorName: 'Dr. Anand Shenoy, MD Hematopathology',
    department: 'Clinical Hematology & Anticoagulation Clinic',
    title: 'Prothrombin Time & International Normalized Ratio (PT/INR)',
    summary: 'Prothrombin Time: 34.2 seconds. INR: 3.12 (Within therapeutic window 2.5 - 3.5 for mechanical mitral valve). Platelet count adequate.',
    details: {
      category: 'Coagulation Profile',
      labResults: [
        { test: 'International Normalized Ratio (INR)', value: '3.12', unit: 'Ratio', range: '2.5 - 3.5', flag: 'NORMAL' },
        { test: 'Prothrombin Time (Patient)', value: '34.2', unit: 'seconds', range: '11.0 - 14.5', flag: 'HIGH' },
        { test: 'Platelet Count', value: '215,000', unit: '/mcL', range: '150,000 - 450,000', flag: 'NORMAL' },
        { test: 'Hemoglobin', value: '13.8', unit: 'g/dL', range: '13.0 - 17.0', flag: 'NORMAL' }
      ],
      clinicalNotes: 'Patient warned: Any acute trauma or head injury requires immediate emergency reversal with 4-factor Prothrombin Complex Concentrate (PCC) and IV Vitamin K.'
    },
    fhirJson: {
      resourceType: 'DiagnosticReport',
      id: 'diag-apollo-inr',
      status: 'final',
      code: { text: 'Coagulation studies - PT/INR monitoring' }
    }
  },

  // Sunita Menon records
  {
    id: 'FHIR_REC_008',
    patientId: 'PAT_SUNITA_04',
    hospitalId: 'HOSP_AIIMS_DEL',
    hospitalName: 'AIIMS New Delhi',
    resourceType: 'DiagnosticReport',
    date: '2025-08-19',
    doctorName: 'Dr. Manjari Tripathi, MD, DM Neurology',
    department: 'Comprehensive Epilepsy Care Center',
    title: 'Video Electroencephalography (Video-EEG) & Brain MRI 3T',
    summary: 'High-resolution epilepsy protocol MRI demonstrates left mesial temporal sclerosis. Video-EEG revealed interictal left temporal sharp-and-slow wave discharges.',
    details: {
      category: 'Neurodiagnostics',
      findings: 'Diagnosis confirmed: Drug-resistant left temporal lobe epilepsy. Currently stabilized on Levetiracetam 750mg BD + Lacosamide 100mg BD.',
      clinicalNotes: 'In case of convulsive status epilepticus lasting > 5 minutes: Immediate IV Midazolam 10mg or IV Lorazepam 4mg. Protect airway.'
    },
    fhirJson: {
      resourceType: 'DiagnosticReport',
      id: 'diag-aiims-eeg-2025',
      status: 'final',
      code: { text: 'Long-term Video Electroencephalography with concurrent 3T MRI' }
    }
  }
];
