import { Patient } from '../types';

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: 'PAT_RAJESH_01',
    rawAadhaar: '648291038921',
    maskedAadhaar: 'XXXX-XXXX-8921',
    abhaId: '91-8472-1092-8921',
    abhaAddress: 'rajesh.kumar91@abdm',
    fullName: 'Rajesh Kumar',
    gender: 'MALE',
    dateOfBirth: '1976-08-14',
    age: 48,
    phone: '+91 98201 44321',
    address: {
      street: 'Flat 402, Shivalik Heights, Sector 14',
      city: 'Rohini, New Delhi',
      state: 'Delhi',
      pincode: '110085'
    },
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256',
    emergencySummary: {
      bloodGroup: 'B Positive (B+)',
      rhFactor: 'Positive',
      isOrganDonor: true,
      criticalAllergies: [
        {
          allergen: 'Penicillin & Amoxicillin',
          severity: 'ANAPHYLACTIC',
          reaction: 'Severe laryngeal edema, acute bronchospasm, profound hypotension (ICU admission in 2021)'
        },
        {
          allergen: 'Ibuprofen / NSAIDs',
          severity: 'SEVERE',
          reaction: 'Acute urticaria and severe bronchospasm'
        }
      ],
      activeHighRiskMeds: [
        {
          name: 'Ticagrelor (Brilinta)',
          dosage: '90 mg oral BD',
          indication: 'Post-Percutaneous Coronary Intervention (PCI)',
          riskAlert: 'Potent P2Y12 Antiplatelet: Extreme hemorrhage risk during emergency surgery/intubation'
        },
        {
          name: 'Insulin Glargine (Lantus)',
          dosage: '24 units subcutaneous at bed time',
          indication: 'Type 1 Diabetes Mellitus',
          riskAlert: 'Hypoglycemia risk if NPO without IV Dextrose infusion'
        },
        {
          name: 'Aspirin (Ecosprin)',
          dosage: '75 mg daily',
          indication: 'Secondary CAD prevention',
          riskAlert: 'Antiplatelet effect, irreversible COX-1 inhibition'
        }
      ],
      chronicConditions: [
        {
          condition: 'Coronary Artery Disease (CAD) - LAD Stenting',
          diagnosedYear: 2023,
          notes: 'Drug-Eluting Stent (Xience Sierra 3.0x28mm) deployed in proximal Left Anterior Descending artery at AIIMS'
        },
        {
          condition: 'Type 1 Diabetes Mellitus (Brittle)',
          diagnosedYear: 2012,
          notes: 'Recent HbA1c 8.8%. Prone to diabetic ketoacidosis under acute trauma stress'
        }
      ],
      implantedDevices: [
        {
          device: 'Coronary Drug-Eluting Stent (DES)',
          model: 'Abbott Xience Sierra 3.0x28mm',
          mriSafe: true,
          implantDate: '2023-11-18'
        }
      ],
      emergencyContacts: [
        {
          name: 'Ramesh Kumar',
          relationship: 'Brother',
          phone: '+91 98201 44321',
          isPrimary: true
        },
        {
          name: 'Sunita Kumar',
          relationship: 'Spouse',
          phone: '+91 98110 55902',
          isPrimary: false
        }
      ]
    },
    registeredHospitals: ['HOSP_AIIMS_DEL', 'HOSP_APOLLO_BLR']
  },
  {
    id: 'PAT_PRIYA_02',
    rawAadhaar: '519482303412',
    maskedAadhaar: 'XXXX-XXXX-3412',
    abhaId: '91-3829-5501-3412',
    abhaAddress: 'priya.sharma89@abdm',
    fullName: 'Priya Sharma',
    gender: 'FEMALE',
    dateOfBirth: '1992-03-22',
    age: 32,
    phone: '+91 99112 88410',
    address: {
      street: 'B-12, Greenwood Enclave',
      city: 'Gurugram',
      state: 'Haryana',
      pincode: '122002'
    },
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=256',
    emergencySummary: {
      bloodGroup: 'O Negative (O-)',
      rhFactor: 'Negative',
      rareBloodAlert: 'Rare Universal Red Blood Cell Donor, but can ONLY receive O-Negative Packed RBCs.',
      isOrganDonor: true,
      criticalAllergies: [
        {
          allergen: 'Sulfonamides (Bactrim/Septra)',
          severity: 'ANAPHYLACTIC',
          reaction: 'Stevens-Johnson Syndrome episode in 2018, extensive bullous skin lesions'
        }
      ],
      activeHighRiskMeds: [
        {
          name: 'Budesonide + Formoterol Inhaler',
          dosage: '400/12 mcg 2 puffs BD',
          indication: 'Brittle Bronchial Asthma',
          riskAlert: 'Risk of status asthmaticus if bronchodilator therapy withheld'
        },
        {
          name: 'Levothyroxine',
          dosage: '75 mcg daily fasting',
          indication: 'Hypothyroidism (Gestational)',
          riskAlert: 'Essential for fetal neurological development'
        }
      ],
      chronicConditions: [
        {
          condition: 'Intrauterine Pregnancy (28 Weeks Gestation)',
          diagnosedYear: 2026,
          notes: 'Second trimester high-risk pregnancy. Avoid category X/D teratogenic pharmaceuticals.'
        },
        {
          condition: 'Severe Persistent Bronchial Asthma',
          diagnosedYear: 2015,
          notes: 'Requires emergency nebulization during acute respiratory distress'
        }
      ],
      implantedDevices: [],
      emergencyContacts: [
        {
          name: 'Dr. Amit Sharma',
          relationship: 'Spouse (Pediatrician)',
          phone: '+91 99112 88410',
          isPrimary: true
        }
      ]
    },
    registeredHospitals: ['HOSP_FORTIS_GGN', 'HOSP_METRO_ER']
  },
  {
    id: 'PAT_VIKRAM_03',
    rawAadhaar: '883140927156',
    maskedAadhaar: 'XXXX-XXXX-7156',
    abhaId: '91-7290-6644-7156',
    abhaAddress: 'vikram.patil62@abdm',
    fullName: 'Vikramaditya Patil',
    gender: 'MALE',
    dateOfBirth: '1962-11-05',
    age: 62,
    phone: '+91 97401 22915',
    address: {
      street: 'Villa 18, Palm Meadows, Whitefield',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560066'
    },
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=256',
    emergencySummary: {
      bloodGroup: 'Bombay Blood Group (hh/Oh)',
      rhFactor: 'Bombay (hh)',
      rareBloodAlert: 'CRITICAL ALERT: Bombay Phenotype (1 in 10,000 in India). Standard O-negative blood will cause FATAL acute hemolytic transfusion reaction! Must obtain Bombay (hh) units only.',
      isOrganDonor: false,
      criticalAllergies: [
        {
          allergen: 'Natural Rubber Latex',
          severity: 'ANAPHYLACTIC',
          reaction: 'Anaphylactic collapse with airway compromise. Use strictly latex-free gloves & endotracheal tubes.'
        },
        {
          allergen: 'Ciprofloxacin / Fluoroquinolones',
          severity: 'SEVERE',
          reaction: 'Severe tendonitis and generalized urticaria'
        }
      ],
      activeHighRiskMeds: [
        {
          name: 'Warfarin Sodium',
          dosage: '5 mg OD nocte',
          indication: 'Prosthetic Mechanical Mitral Valve',
          riskAlert: 'EXTREME HEMORRHAGE RISK. INR must be immediately checked; administer Vitamin K / Prothrombin Complex Concentrate (PCC) before emergency surgery.'
        },
        {
          name: 'Digoxin',
          dosage: '0.25 mg OD',
          indication: 'Atrial Fibrillation Rate Control',
          riskAlert: 'Narrow therapeutic window, risk of lethal digitalis toxicity with hypokalemia'
        }
      ],
      chronicConditions: [
        {
          condition: 'Mechanical Mitral Valve Replacement (St. Jude Medical)',
          diagnosedYear: 2021,
          notes: 'Target INR 2.5 - 3.5. Mandatory endocarditis prophylaxis for invasive procedures.'
        },
        {
          condition: 'Permanent Atrial Fibrillation',
          diagnosedYear: 2019,
          notes: 'High CHADS-VASc score (4)'
        }
      ],
      implantedDevices: [
        {
          device: 'Mechanical Bileaflet Mitral Heart Valve',
          model: 'St. Jude Medical 29mm Regent',
          mriSafe: true,
          implantDate: '2021-04-12'
        }
      ],
      emergencyContacts: [
        {
          name: 'Kavita Patil',
          relationship: 'Daughter',
          phone: '+91 97401 22915',
          isPrimary: true
        }
      ]
    },
    registeredHospitals: ['HOSP_NARAYANA_BLR', 'HOSP_APOLLO_BLR']
  },
  {
    id: 'PAT_SUNITA_04',
    rawAadhaar: '331077444509',
    maskedAadhaar: 'XXXX-XXXX-4509',
    abhaId: '91-1920-8842-4509',
    abhaAddress: 'sunita.menon97@abdm',
    fullName: 'Sunita Menon',
    gender: 'FEMALE',
    dateOfBirth: '1997-06-19',
    age: 27,
    phone: '+91 94471 33280',
    address: {
      street: '14/B, Panampilly Nagar',
      city: 'Kochi',
      state: 'Kerala',
      pincode: '682036'
    },
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256',
    emergencySummary: {
      bloodGroup: 'A Positive (A+)',
      rhFactor: 'Positive',
      isOrganDonor: true,
      criticalAllergies: [
        {
          allergen: 'Cephalosporins (Ceftriaxone, Cefotaxime)',
          severity: 'ANAPHYLACTIC',
          reaction: 'Severe angioedema with vocal cord spasm'
        },
        {
          allergen: 'Peanuts / Tree Nuts',
          severity: 'SEVERE',
          reaction: 'Bronchial constriction and generalized rash'
        }
      ],
      activeHighRiskMeds: [
        {
          name: 'Levetiracetam (Keppra)',
          dosage: '750 mg oral BD',
          indication: 'Intractable Focal Epilepsy',
          riskAlert: 'Do NOT abruptly discontinue: status epilepticus trigger hazard. Switch to IV Keppra if unconscious.'
        },
        {
          name: 'Lacosamide',
          dosage: '100 mg BD',
          indication: 'Secondary generalized seizures',
          riskAlert: 'PR interval prolongation on ECG'
        }
      ],
      chronicConditions: [
        {
          condition: 'Focal Epilepsy with Secondary Generalization',
          diagnosedYear: 2018,
          notes: 'Last generalized tonic-clonic cluster recorded 4 months ago. ER protocol: IV Lorazepam 4mg followed by IV Keppra.'
        }
      ],
      implantedDevices: [],
      emergencyContacts: [
        {
          name: 'Col. K. Menon',
          relationship: 'Father',
          phone: '+91 94471 33280',
          isPrimary: true
        }
      ]
    },
    registeredHospitals: ['HOSP_AIIMS_DEL', 'HOSP_FORTIS_GGN']
  }
];
