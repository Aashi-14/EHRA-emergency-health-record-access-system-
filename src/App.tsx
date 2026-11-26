import React, { useState } from 'react';
import { 
  Patient, 
  HospitalNode, 
  FhirClinicalRecord, 
  AuditLogEntry, 
  AccessMode, 
  TriageUrgency,
  AttendingDoctor
} from './types';
import { INITIAL_PATIENTS } from './data/mockPatients';
import { MOCK_HOSPITALS, DEFAULT_DOCTORS } from './data/mockHospitals';
import { INITIAL_FHIR_RECORDS } from './data/mockFhirRecords';
import { computeBlockHash } from './utils/cryptoSim';
import { Header, ActiveTab } from './components/Header';
import { ScannerTriageView } from './components/ScannerTriageView';
import { FederatedEhrView } from './components/FederatedEhrView';
import { CardStudioView } from './components/CardStudioView';
import { TokenizationSecurityView } from './components/TokenizationSecurityView';
import { AuditLedgerView } from './components/AuditLedgerView';
import { NotificationModal, AlertNotification } from './components/NotificationModal';
import { StaffPortalView } from './components/StaffPortalView';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('triage');
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [hospitals] = useState<HospitalNode[]>(MOCK_HOSPITALS);
  const [records, setRecords] = useState<FhirClinicalRecord[]>(INITIAL_FHIR_RECORDS);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(INITIAL_PATIENTS[0]);

  // Doctor / Staff Session State
  const [doctors, setDoctors] = useState<AttendingDoctor[]>(DEFAULT_DOCTORS);
  const [currentDoctor, setCurrentDoctor] = useState<AttendingDoctor | null>(DEFAULT_DOCTORS[0]);

  // Authorized emergency session state
  const [authorizedSession, setAuthorizedSession] = useState<{
    patientId: string;
    mode: AccessMode;
    urgency: TriageUrgency;
    authorizedAt: string;
    justification: string;
  } | null>({
    patientId: INITIAL_PATIENTS[0].id,
    mode: 'BREAK_GLASS_EMERGENCY',
    urgency: 'RED_CRITICAL',
    authorizedAt: '2026-11-02 07:15:32 IST',
    justification: 'Unconscious / Polytrauma (GCS < 8)'
  });

  // Seeded historical audit logs
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([
    {
      id: 'AUDIT_BLK_101',
      timestamp: '2026-11-02 07:15:32',
      patientAadhaarMasked: INITIAL_PATIENTS[0].maskedAadhaar,
      patientAbhaId: INITIAL_PATIENTS[0].abhaId,
      patientName: INITIAL_PATIENTS[0].fullName,
      accessMode: 'BREAK_GLASS_EMERGENCY',
      triageLevel: 'RED_CRITICAL',
      doctorName: DEFAULT_DOCTORS[0].name,
      doctorRegistrationNo: DEFAULT_DOCTORS[0].medicalRegNo,
      hospitalName: `${DEFAULT_DOCTORS[0].hospital} (${DEFAULT_DOCTORS[0].hospitalLocation})`,
      emergencyJustification: 'Unconscious / Polytrauma (GCS < 8) following high-speed RTA on Ring Road',
      retrievedRecordsCount: 3,
      dataPointers: ['in.gov.aiims.delhi.hie', 'in.apollo.bangalore.hie'],
      blockHash: '0x8f2a1b94e82410bc9318a47291038e91fa482910a34b21901c89012489e210fa',
      prevBlockHash: '0x0000000000000000000000000000000000000000000000000000000000000000'
    },
    {
      id: 'AUDIT_BLK_100',
      timestamp: '2026-10-28 14:22:10',
      patientAadhaarMasked: INITIAL_PATIENTS[1].maskedAadhaar,
      patientAbhaId: INITIAL_PATIENTS[1].abhaId,
      patientName: INITIAL_PATIENTS[1].fullName,
      accessMode: 'PATIENT_OTP_CONSENT',
      triageLevel: 'GREEN_STANDARD',
      doctorName: 'Dr. Sunita Mittal',
      doctorRegistrationNo: 'DMC/2014/082194',
      hospitalName: 'Fortis Memorial Research Institute (Sector 44, Gurugram, Haryana)',
      emergencyJustification: 'Routine antenatal anomaly scan consultation with patient OTP consent',
      retrievedRecordsCount: 2,
      dataPointers: ['in.fortis.gurugram.hie'],
      blockHash: '0x3c710491823901a890124cfa890123ef982019482014a9012849012489012abc',
      prevBlockHash: '0x8f2a1b94e82410bc9318a47291038e91fa482910a34b21901c89012489e210fa'
    }
  ]);

  // Kin SMS Notifications
  const [notifications, setNotifications] = useState<AlertNotification[]>([
    {
      id: 'NOTIF_01',
      timestamp: '2026-11-02 07:16:04',
      recipientName: 'Ramesh Kumar (Brother)',
      recipientPhone: '+91 98201 44321',
      patientName: 'Rajesh Kumar',
      message: 'HOSPITAL EMERGENCY ALERT: Rajesh Kumar has been admitted to Trauma Bay 2 at Metro Apex Trauma Center. Attending Dr. Pooja Sharma (NMC/2018/049182). Break-Glass health records accessed under DPDP §7(d). Please reach hospital casualty immediately.',
      deliveryStatus: 'DELIVERED'
    }
  ]);
  const [isNotifModalOpen, setIsNotifModalOpen] = useState(false);

  // Authorize Emergency Access handler
  const handleAuthorizeEmergencyAccess = (
    patient: Patient,
    mode: AccessMode,
    urgency: TriageUrgency,
    justification: string
  ) => {
    const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
    const docName = currentDoctor ? currentDoctor.name : 'Authorized Attending Physician';
    const docReg = currentDoctor ? currentDoctor.medicalRegNo : 'NMC/RESUS/EMERGENCY';
    const hospName = currentDoctor ? `${currentDoctor.hospital} (${currentDoctor.hospitalLocation})` : 'Metro Apex Trauma & Emergency Center, New Delhi';

    // Create new session
    setAuthorizedSession({
      patientId: patient.id,
      mode,
      urgency,
      authorizedAt: `${timestamp} IST`,
      justification
    });

    // Create tamper-evident audit ledger block
    const prevHash = auditLogs[0]?.blockHash || '0x0000000000000000000000000000000000000000000000000000000000000000';
    const payload = `${patient.id}:${mode}:${urgency}:${docReg}:${timestamp}`;
    const newHash = '0x' + computeBlockHash(payload, prevHash);

    const newLogEntry: AuditLogEntry = {
      id: `AUDIT_BLK_${Date.now().toString().slice(-4)}`,
      timestamp,
      patientAadhaarMasked: patient.maskedAadhaar,
      patientAbhaId: patient.abhaId,
      patientName: patient.fullName,
      accessMode: mode,
      triageLevel: urgency,
      doctorName: docName,
      doctorRegistrationNo: docReg,
      hospitalName: hospName,
      emergencyJustification: justification,
      retrievedRecordsCount: records.filter(r => r.patientId === patient.id).length,
      dataPointers: patient.registeredHospitals,
      blockHash: newHash,
      prevBlockHash: prevHash
    };

    setAuditLogs([newLogEntry, ...auditLogs]);

    // If break-glass emergency, automatically dispatch emergency SMS to primary kin!
    const primaryKin = patient.emergencySummary.emergencyContacts.find(c => c.isPrimary) || patient.emergencySummary.emergencyContacts[0];
    if (primaryKin && mode === 'BREAK_GLASS_EMERGENCY') {
      const kinSms: AlertNotification = {
        id: `NOTIF_${Date.now()}`,
        timestamp,
        recipientName: `${primaryKin.name} (${primaryKin.relationship})`,
        recipientPhone: primaryKin.phone,
        patientName: patient.fullName,
        message: `EMERGENCY ADMISSION NOTICE: ${patient.fullName} has been admitted in critical status (${urgency}) to ${currentDoctor ? currentDoctor.hospital : 'Emergency Center'}. Attending: ${docName} (${docReg}). Clinical records accessed under DPDP Act §7(d). Call casualty at +91 11 2658 8500.`,
        deliveryStatus: 'DELIVERED'
      };
      setNotifications(prev => [kinSms, ...prev]);
    }
  };

  // Kin Alert SMS manual trigger
  const handleSendKinAlert = (contactName: string, phone: string, patientName: string) => {
    const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
    const docName = currentDoctor ? currentDoctor.name : 'Attending ER Physician';
    const kinSms: AlertNotification = {
      id: `NOTIF_${Date.now()}`,
      timestamp,
      recipientName: contactName,
      recipientPhone: phone,
      patientName,
      message: `HOSPITAL ADMISSION UPDATE: Patient ${patientName} is under treatment in ER Trauma Bay. Attending ${docName}. Contact ER Casualty Desk immediately.`,
      deliveryStatus: 'DELIVERED'
    };
    setNotifications(prev => [kinSms, ...prev]);
  };

  // Add new clinical note into federated records
  const handleAddEncounterRecord = (newRecord: FhirClinicalRecord) => {
    setRecords(prev => [newRecord, ...prev]);
  };

  // Add new enrolled patient
  const handleAddNewPatient = (newPatient: Patient) => {
    setPatients(prev => [newPatient, ...prev]);
  };

  // Register new authorized doctor
  const handleRegisterDoctor = (newDoc: AttendingDoctor) => {
    setDoctors(prev => [newDoc, ...prev]);
    setCurrentDoctor(newDoc);
  };

  // Urgent Trauma Code Red drill
  const handleSimulateUrgentTrauma = () => {
    if (!currentDoctor) {
      setCurrentDoctor(DEFAULT_DOCTORS[0]);
    }
    const targetPatient = patients.find(p => p.id === 'PAT_VIKRAM_03') || patients[0];
    setSelectedPatient(targetPatient);
    setActiveTab('triage');
    handleAuthorizeEmergencyAccess(
      targetPatient,
      'BREAK_GLASS_EMERGENCY',
      'RED_CRITICAL',
      'Massive Hemorrhage / Acute Head Trauma with Mechanical Mitral Valve on Warfarin'
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Top Bar Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSimulateUrgentTrauma={handleSimulateUrgentTrauma}
        unreadAlertCount={notifications.length}
        onOpenNotifications={() => setIsNotifModalOpen(true)}
        currentDoctor={currentDoctor}
      />

      {/* Main Viewport Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'triage' && (
          <ScannerTriageView
            patients={patients}
            selectedPatient={selectedPatient}
            onSelectPatient={(p) => setSelectedPatient(p)}
            attendingDoctor={currentDoctor}
            onAuthorizeEmergencyAccess={handleAuthorizeEmergencyAccess}
            authorizedSession={authorizedSession}
            onNavigateToFederatedEhr={() => setActiveTab('federated')}
            onSendKinAlert={handleSendKinAlert}
            onOpenStaffPortal={() => setActiveTab('staff')}
          />
        )}

        {activeTab === 'federated' && (
          <FederatedEhrView
            patient={selectedPatient || patients[0]}
            hospitals={hospitals}
            records={records}
            attendingDoctor={currentDoctor}
            onAddEncounterRecord={handleAddEncounterRecord}
            onReturnToTriage={() => setActiveTab('triage')}
            onOpenStaffPortal={() => setActiveTab('staff')}
          />
        )}

        {activeTab === 'staff' && (
          <StaffPortalView
            currentDoctor={currentDoctor}
            doctorsList={doctors}
            hospitals={hospitals}
            onLoginDoctor={(doc) => setCurrentDoctor(doc)}
            onRegisterDoctor={handleRegisterDoctor}
            onLogoutDoctor={() => setCurrentDoctor(null)}
            onReturnToTriage={() => setActiveTab('triage')}
          />
        )}

        {activeTab === 'cards' && (
          <CardStudioView
            patients={patients}
            onAddNewPatient={handleAddNewPatient}
            onScanInEr={(patient) => {
              setSelectedPatient(patient);
              setActiveTab('triage');
            }}
          />
        )}

        {activeTab === 'security' && (
          <TokenizationSecurityView />
        )}

        {activeTab === 'audit' && (
          <AuditLedgerView auditLogs={auditLogs} />
        )}
      </main>

      {/* Next-of-Kin SMS Dispatch Modal */}
      <NotificationModal
        isOpen={isNotifModalOpen}
        onClose={() => setIsNotifModalOpen(false)}
        notifications={notifications}
        onClearNotifications={() => setNotifications([])}
      />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            EHRA · Emergency Health Record Access System (ABDM & HL7 FHIR Interoperability).
          </p>
          <div className="flex items-center gap-4 text-slate-600">
            <span>Aadhaar Act 2016 Compliant</span>
            <span>·</span>
            <span>DPDP Act 2023 §7(d)</span>
            <span>·</span>
            <span>Medical Council Credentialed</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
