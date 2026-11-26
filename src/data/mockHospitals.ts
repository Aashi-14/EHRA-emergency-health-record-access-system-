import { HospitalNode, AttendingDoctor } from '../types';

export const DEFAULT_DOCTORS: AttendingDoctor[] = [
  {
    id: 'DOC_POOJA_01',
    name: 'Dr. Pooja Sharma',
    email: 'dr.pooja.sharma@metroemergency.gov.in',
    medicalRegNo: 'NMC/2018/049182',
    designation: 'Senior Resident & Trauma Team Lead',
    department: 'Emergency & Acute Care Medicine',
    hospital: 'Metro Apex Trauma & Emergency Center',
    hospitalLocation: 'Ring Road, New Delhi, Delhi',
    role: 'TRAUMA_LEAD',
    isVerified: true,
    avatarUrl: '/src/assets/images/doctor_triage_lead_1793633227763.jpg'
  },
  {
    id: 'DOC_RAJESH_02',
    name: 'Dr. Rajesh Varma',
    email: 'dr.rvarma@apollo.hospitals.in',
    medicalRegNo: 'KMC/2012/083192',
    designation: 'Chief Consultant, Critical Care & Casualty',
    department: 'Department of Emergency Medicine',
    hospital: 'Apollo Hospitals Bannerghatta',
    hospitalLocation: 'Bannerghatta Road, Bengaluru, Karnataka',
    role: 'EMERGENCY_PHYSICIAN',
    isVerified: true,
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=256'
  },
  {
    id: 'DOC_SUNITA_03',
    name: 'Dr. Sunita Mittal',
    email: 'smittal@fortishealthcare.com',
    medicalRegNo: 'DMC/2014/082194',
    designation: 'Associate Director, Emergency Triage',
    department: 'Casualty & Resuscitation Unit',
    hospital: 'Fortis Memorial Research Institute',
    hospitalLocation: 'Sector 44, Gurugram, Haryana',
    role: 'CASUALTY_MO',
    isVerified: true,
    avatarUrl: 'https://images.unsplash.com/photo-1594824813637-c73e895c18f3?auto=format&fit=crop&q=80&w=256'
  }
];

export const CURRENT_DOCTOR: AttendingDoctor = DEFAULT_DOCTORS[0];

export const MOCK_HOSPITALS: HospitalNode[] = [
  {
    id: 'HOSP_AIIMS_DEL',
    name: 'All India Institute of Medical Sciences (AIIMS)',
    code: 'AIIMS-DEL-01',
    category: 'GOVERNMENT_APEX',
    city: 'New Delhi',
    state: 'Delhi',
    abdmNodeId: 'in.gov.aiims.delhi.hie',
    isOnline: true,
    fhirVersion: 'R4 (v4.0.1)'
  },
  {
    id: 'HOSP_APOLLO_BLR',
    name: 'Apollo Hospitals Bannerghatta',
    code: 'APOLLO-BLR-04',
    category: 'PRIVATE_TERTIARY',
    city: 'Bengaluru',
    state: 'Karnataka',
    abdmNodeId: 'in.apollo.bangalore.hie',
    isOnline: true,
    fhirVersion: 'R4 (v4.0.1)'
  },
  {
    id: 'HOSP_FORTIS_GGN',
    name: 'Fortis Memorial Research Institute',
    code: 'FORTIS-GGN-02',
    category: 'PRIVATE_TERTIARY',
    city: 'Gurugram',
    state: 'Haryana',
    abdmNodeId: 'in.fortis.gurugram.hie',
    isOnline: true,
    fhirVersion: 'R4 (v4.0.1)'
  },
  {
    id: 'HOSP_NARAYANA_BLR',
    name: 'Narayana Institute of Cardiac Sciences',
    code: 'NICS-BLR-01',
    category: 'SPECIALTY_TRAUMA',
    city: 'Bengaluru',
    state: 'Karnataka',
    abdmNodeId: 'in.narayana.cardiac.hie',
    isOnline: true,
    fhirVersion: 'R4 (v4.0.1)'
  },
  {
    id: 'HOSP_METRO_ER',
    name: 'Metro Apex Trauma & Emergency Center',
    code: 'METRO-ER-DEL',
    category: 'SPECIALTY_TRAUMA',
    city: 'New Delhi',
    state: 'Delhi',
    abdmNodeId: 'in.metro.emergency.hie',
    isOnline: true,
    fhirVersion: 'R4 (v4.0.1)'
  }
];
