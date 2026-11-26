import React, { useState } from 'react';
import { Patient } from '../types';
import { AadhaarCardView } from './AadhaarCardView';
import { 
  CreditCard, 
  PlusCircle, 
  Sparkles, 
  Printer, 
  Download, 
  CheckCircle2, 
  UserPlus, 
  AlertCircle 
} from 'lucide-react';
import { generateVerhoeffCheckDigit, maskAadhaar } from '../utils/cryptoSim';

interface CardStudioViewProps {
  patients: Patient[];
  onAddNewPatient: (newPatient: Patient) => void;
  onScanInEr: (patient: Patient) => void;
}

export const CardStudioView: React.FC<CardStudioViewProps> = ({
  patients,
  onAddNewPatient,
  onScanInEr
}) => {
  const [selectedPatientId, setSelectedPatientId] = useState<string>(patients[0]?.id || '');
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  // Form states for new patient creation
  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState<'MALE' | 'FEMALE' | 'OTHER'>('MALE');
  const [dob, setDob] = useState('1990-05-15');
  const [bloodGroup, setBloodGroup] = useState('O Positive (O+)');
  const [allergen, setAllergen] = useState('Ceftriaxone');
  const [allergyReaction, setAllergyReaction] = useState('Severe bronchospasm and facial swelling');
  const [highRiskMed, setHighRiskMed] = useState('Apixaban (Eliquis) 5mg BD');
  const [medRiskAlert, setMedRiskAlert] = useState('Direct Oral Anticoagulant (DOAC) - severe bleeding risk');
  const [kinName, setKinName] = useState('Rohit Verma');
  const [kinPhone, setKinPhone] = useState('+91 98765 43210');

  const activePatient = patients.find(p => p.id === selectedPatientId) || patients[0];

  const handleCreatePatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;

    // Generate valid 12-digit Aadhaar with Verhoeff check digit
    const random11 = Math.floor(10000000000 + Math.random() * 90000000000).toString();
    const checkDigit = generateVerhoeffCheckDigit(random11);
    const valid12 = random11 + checkDigit;
    const masked = maskAadhaar(valid12);

    const randomAbhaNum = `91-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}-${valid12.slice(-4)}`;
    const cleanUser = fullName.toLowerCase().replace(/[^a-z0-9]/g, '');
    const abhaAddress = `${cleanUser}${Math.floor(10 + Math.random() * 89)}@abdm`;

    const newPatient: Patient = {
      id: `PAT_${Date.now()}`,
      rawAadhaar: valid12,
      maskedAadhaar: masked,
      abhaId: randomAbhaNum,
      abhaAddress: abhaAddress,
      fullName: fullName.trim(),
      gender: gender,
      dateOfBirth: dob,
      age: new Date().getFullYear() - new Date(dob).getFullYear(),
      phone: '+91 ' + Math.floor(9000000000 + Math.random() * 999999999).toString(),
      address: {
        street: 'Flat 204, Metro Green Enclave',
        city: 'New Delhi',
        state: 'Delhi',
        pincode: '110001'
      },
      photoUrl: gender === 'FEMALE' 
        ? 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=256'
        : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256',
      emergencySummary: {
        bloodGroup: bloodGroup,
        rhFactor: bloodGroup.includes('-') ? 'Negative' : 'Positive',
        isOrganDonor: true,
        criticalAllergies: allergen ? [{
          allergen: allergen,
          severity: 'ANAPHYLACTIC',
          reaction: allergyReaction
        }] : [],
        activeHighRiskMeds: highRiskMed ? [{
          name: highRiskMed.split(' ')[0],
          dosage: highRiskMed,
          indication: 'Thromboprophylaxis / Anticoagulation',
          riskAlert: medRiskAlert
        }] : [],
        chronicConditions: [
          {
            condition: 'High-Risk Emergency Presentation',
            diagnosedYear: 2024,
            notes: 'Enrolled via AadhaarMed ABHA Testbench'
          }
        ],
        implantedDevices: [],
        emergencyContacts: [
          {
            name: kinName || 'Primary Kin',
            relationship: 'Family Member',
            phone: kinPhone,
            isPrimary: true
          }
        ]
      },
      registeredHospitals: ['HOSP_AIIMS_DEL', 'HOSP_METRO_ER']
    };

    onAddNewPatient(newPatient);
    setSelectedPatientId(newPatient.id);
    setIsCreatingNew(false);
  };

  const handlePrintCard = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-600 mb-1">
            <CreditCard className="w-4 h-4" />
            <span>UIDAI Aadhaar & NHA ABHA Credential Studio</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900">
            Physical Aadhaar & ABHA Health Card Studio
          </h1>
          <p className="text-xs text-slate-500 max-w-2xl mt-1 leading-relaxed">
            Preview photorealistic physical Aadhaar and ABHA Smart Health Cards with tamper-evident QR codes, security guilloche textures, and linked clinical payloads.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setIsCreatingNew(!isCreatingNew)}
            className="px-3.5 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <UserPlus className="w-4 h-4" />
            <span>{isCreatingNew ? 'Cancel Creation' : 'Enroll Custom Patient'}</span>
          </button>
          <button
            onClick={handlePrintCard}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4 text-slate-600" />
            <span>Print ID Card</span>
          </button>
        </div>
      </div>

      {/* Enroll Custom Patient Modal Form */}
      {isCreatingNew && (
        <div className="bg-white rounded-xl border border-teal-200 p-6 shadow-md space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-teal-600" />
              <h2 className="text-sm font-bold text-slate-900">Enroll New Citizen & Health Record</h2>
            </div>
            <span className="text-[11px] font-mono text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
              Auto-Calculates Verhoeff Checksum
            </span>
          </div>

          <form onSubmit={handleCreatePatient} className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Full Name</label>
              <input
                type="text"
                placeholder="e.g. Ananya Sen"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border border-slate-300 rounded-lg p-2 focus:ring-2 focus:ring-teal-500"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as 'MALE' | 'FEMALE' | 'OTHER')}
                className="w-full border border-slate-300 rounded-lg p-2 focus:ring-2 focus:ring-teal-500"
              >
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Date of Birth</label>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full border border-slate-300 rounded-lg p-2 focus:ring-2 focus:ring-teal-500"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Blood Group</label>
              <select
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="w-full border border-slate-300 rounded-lg p-2 focus:ring-2 focus:ring-teal-500"
              >
                <option value="O Positive (O+)">O Positive (O+)</option>
                <option value="O Negative (O-)">O Negative (O-)</option>
                <option value="A Positive (A+)">A Positive (A+)</option>
                <option value="A Negative (A-)">A Negative (A-)</option>
                <option value="B Positive (B+)">B Positive (B+)</option>
                <option value="B Negative (B-)">B Negative (B-)</option>
                <option value="AB Positive (AB+)">AB Positive (AB+)</option>
                <option value="AB Negative (AB-)">AB Negative (AB-)</option>
                <option value="Bombay Blood Group (hh/Oh)">Bombay Blood Group (hh/Oh)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Critical Drug Allergy</label>
              <input
                type="text"
                placeholder="e.g. Cephalosporins / Penicillin"
                value={allergen}
                onChange={(e) => setAllergen(e.target.value)}
                className="w-full border border-slate-300 rounded-lg p-2 focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Allergic Reaction Details</label>
              <input
                type="text"
                placeholder="e.g. Acute anaphylactic bronchospasm"
                value={allergyReaction}
                onChange={(e) => setAllergyReaction(e.target.value)}
                className="w-full border border-slate-300 rounded-lg p-2 focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">High-Risk Medication</label>
              <input
                type="text"
                placeholder="e.g. Apixaban 5mg BD / Warfarin"
                value={highRiskMed}
                onChange={(e) => setHighRiskMed(e.target.value)}
                className="w-full border border-slate-300 rounded-lg p-2 focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Next of Kin Name</label>
              <input
                type="text"
                value={kinName}
                onChange={(e) => setKinName(e.target.value)}
                className="w-full border border-slate-300 rounded-lg p-2 focus:ring-2 focus:ring-teal-500"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Kin Emergency Mobile</label>
              <input
                type="text"
                value={kinPhone}
                onChange={(e) => setKinPhone(e.target.value)}
                className="w-full border border-slate-300 rounded-lg p-2 focus:ring-2 focus:ring-teal-500"
                required
              />
            </div>

            <div className="md:col-span-3 pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsCreatingNew(false)}
                className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-lg shadow-sm"
              >
                Generate Verified Card & Register In Network
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Gallery & Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Patient Selector List (4 Cols) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-2">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Enrolled Citizens ({patients.length})
            </h3>
            <p className="text-[11px] text-slate-500">
              Select citizen to view their official physical card formats:
            </p>

            <div className="space-y-1.5 pt-1">
              {patients.map((p) => {
                const isSelected = selectedPatientId === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPatientId(p.id)}
                    className={`w-full p-2.5 rounded-lg border text-left flex items-center justify-between transition-all ${
                      isSelected
                        ? 'border-teal-600 bg-teal-50 text-teal-950 font-semibold'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={p.photoUrl}
                        alt={p.fullName}
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 rounded-full object-cover shrink-0"
                      />
                      <div className="truncate text-xs">
                        <p className="font-bold truncate">{p.fullName}</p>
                        <p className="text-[10px] font-mono text-slate-500">{p.maskedAadhaar}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-red-600 bg-red-50 border border-red-100 px-1.5 py-0.5 rounded shrink-0">
                      {p.emergencySummary.bloodGroup.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Physical Card Preview & Clinical Payload (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Active Card Holder</span>
                <h2 className="text-lg font-bold text-slate-900">{activePatient.fullName}</h2>
              </div>

              <button
                onClick={() => onScanInEr(activePatient)}
                className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors flex items-center gap-2 self-start sm:self-auto"
              >
                <CreditCard className="w-4 h-4" />
                <span>Simulate Scan in Casualty ER</span>
              </button>
            </div>

            {/* Interactive Aadhaar / ABHA Card */}
            <div className="flex justify-center py-2">
              <AadhaarCardView
                patient={activePatient}
                onScanThisCard={(p) => onScanInEr(p)}
                variant="both"
              />
            </div>

            {/* Payload Breakdown Box */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700 uppercase tracking-wider">
                  Cryptographic QR Payload Schema (UIDAI Offline XML v2.0)
                </span>
                <span className="font-mono text-teal-600 text-[11px]">ECDSA-P256 Signed</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                The 2D Barcode / QR matrix stores a tamper-evident digital token. The scanner extracts demographic indicators (Name, DOB, Gender, Masked UID) and cryptographically links to the patient&apos;s ABHA record pointer without transmitting biometric hashes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
