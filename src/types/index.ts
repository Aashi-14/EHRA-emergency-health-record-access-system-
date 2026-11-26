export type TriageUrgency = 'RED_CRITICAL' | 'YELLOW_URGENT' | 'GREEN_STANDARD';

export type AccessMode = 'BREAK_GLASS_EMERGENCY' | 'PATIENT_OTP_CONSENT';

export interface PatientEmergencySummary {
  bloodGroup: string;
  rhFactor: 'Positive' | 'Negative' | 'Bombay (hh)';
  rareBloodAlert?: string;
  isOrganDonor: boolean;
  criticalAllergies: {
    allergen: string;
    severity: 'ANAPHYLACTIC' | 'SEVERE' | 'MODERATE';
    reaction: string;
  }[];
  activeHighRiskMeds: {
    name: string;
    dosage: string;
    indication: string;
    riskAlert: string;
  }[];
  chronicConditions: {
    condition: string;
    diagnosedYear: number;
    notes: string;
  }[];
  implantedDevices: {
    device: string;
    model: string;
    mriSafe: boolean;
    implantDate: string;
  }[];
  emergencyContacts: {
    name: string;
    relationship: string;
    phone: string;
    isPrimary: boolean;
  }[];
}

export interface Patient {
  id: string; // Internal UUID
  rawAadhaar: string; // 12-digit representation (used for sim)
  maskedAadhaar: string; // XXXX-XXXX-1234
  abhaId: string; // 14-digit ABHA number: 91-XXXX-XXXX-XXXX
  abhaAddress: string; // username@abdm
  fullName: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  dateOfBirth: string; // YYYY-MM-DD
  age: number;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
  photoUrl: string;
  emergencySummary: PatientEmergencySummary;
  registeredHospitals: string[]; // Hospital IDs having records
}

export interface HospitalNode {
  id: string;
  name: string;
  code: string;
  category: 'GOVERNMENT_APEX' | 'PRIVATE_TERTIARY' | 'SPECIALTY_TRAUMA' | 'DISTRICT_HOSPITAL';
  city: string;
  state: string;
  abdmNodeId: string;
  isOnline: boolean;
  fhirVersion: string;
}

export type FhirResourceType = 
  | 'AllergyIntolerance'
  | 'Condition'
  | 'MedicationStatement'
  | 'DiagnosticReport'
  | 'Encounter'
  | 'Procedure'
  | 'CarePlan';

export interface FhirClinicalRecord {
  id: string;
  patientId: string;
  hospitalId: string;
  hospitalName: string;
  resourceType: FhirResourceType;
  date: string;
  doctorName: string;
  department: string;
  title: string;
  summary: string;
  details: {
    category?: string;
    findings?: string;
    labResults?: { test: string; value: string; unit: string; range: string; flag?: 'HIGH' | 'LOW' | 'NORMAL' }[];
    prescriptionItems?: { drug: string; dosage: string; frequency: string; duration: string }[];
    clinicalNotes?: string;
  };
  fhirJson: Record<string, unknown>;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  patientAadhaarMasked: string;
  patientAbhaId: string;
  patientName: string;
  accessMode: AccessMode;
  triageLevel: TriageUrgency;
  doctorName: string;
  doctorRegistrationNo: string;
  hospitalName: string;
  emergencyJustification: string;
  retrievedRecordsCount: number;
  dataPointers: string[];
  blockHash: string;
  prevBlockHash: string;
}

export interface AttendingDoctor {
  id: string;
  name: string;
  email: string;
  medicalRegNo: string;
  designation: string;
  hospital: string;
  hospitalLocation: string;
  department: string;
  role: 'TRAUMA_LEAD' | 'EMERGENCY_PHYSICIAN' | 'CASUALTY_MO' | 'TRIAGE_NURSE';
  isVerified: boolean;
  avatarUrl: string;
}
