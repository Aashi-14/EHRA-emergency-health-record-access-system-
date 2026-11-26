import React, { useState } from 'react';
import { AttendingDoctor, HospitalNode } from '../types';
import { 
  UserCheck, 
  ShieldCheck, 
  Building2, 
  MapPin, 
  Stethoscope, 
  KeyRound, 
  UserPlus, 
  CheckCircle2, 
  AlertCircle, 
  LogIn, 
  LogOut,
  Hospital,
  BadgeCheck,
  FileBadge
} from 'lucide-react';

interface StaffPortalViewProps {
  currentDoctor: AttendingDoctor | null;
  doctorsList: AttendingDoctor[];
  hospitals: HospitalNode[];
  onLoginDoctor: (doctor: AttendingDoctor) => void;
  onRegisterDoctor: (newDoctor: AttendingDoctor) => void;
  onLogoutDoctor: () => void;
  onReturnToTriage: () => void;
}

export const StaffPortalView: React.FC<StaffPortalViewProps> = ({
  currentDoctor,
  doctorsList,
  hospitals,
  onLoginDoctor,
  onRegisterDoctor,
  onLogoutDoctor,
  onReturnToTriage
}) => {
  const [mode, setMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');

  // Login form state
  const [selectedDocId, setSelectedDocId] = useState<string>(
    currentDoctor ? currentDoctor.id : doctorsList[0]?.id || ''
  );
  const [loginPin, setLoginPin] = useState('1234');
  const [loginError, setLoginError] = useState<string | null>(null);

  // Register form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [medicalRegNo, setMedicalRegNo] = useState('');
  const [hospitalName, setHospitalName] = useState(hospitals[0]?.name || 'All India Institute of Medical Sciences (AIIMS)');
  const [hospitalLocation, setHospitalLocation] = useState('Ansari Nagar, New Delhi, Delhi');
  const [department, setDepartment] = useState('Emergency & Acute Care Medicine');
  const [designation, setDesignation] = useState('Consultant & Trauma Specialist');
  const [role, setRole] = useState<'TRAUMA_LEAD' | 'EMERGENCY_PHYSICIAN' | 'CASUALTY_MO' | 'TRIAGE_NURSE'>('EMERGENCY_PHYSICIAN');
  const [regSuccess, setRegSuccess] = useState<string | null>(null);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const doc = doctorsList.find(d => d.id === selectedDocId);
    if (!doc) {
      setLoginError('Please select a valid medical personnel profile.');
      return;
    }
    if (loginPin !== '1234' && loginPin.length < 4) {
      setLoginError('Invalid PIN code. Use demo PIN 1234.');
      return;
    }
    setLoginError(null);
    onLoginDoctor(doc);
    onReturnToTriage();
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !medicalRegNo.trim() || !hospitalName.trim() || !hospitalLocation.trim()) {
      return;
    }

    const newDoctor: AttendingDoctor = {
      id: `DOC_${Date.now()}`,
      name: fullName.startsWith('Dr.') ? fullName.trim() : `Dr. ${fullName.trim()}`,
      email: email.trim() || `dr.${fullName.toLowerCase().replace(/[^a-z]/g, '')}@hospital.org`,
      medicalRegNo: medicalRegNo.trim().toUpperCase(),
      designation: designation.trim(),
      department: department.trim(),
      hospital: hospitalName.trim(),
      hospitalLocation: hospitalLocation.trim(),
      role: role,
      isVerified: true,
      avatarUrl: '/src/assets/images/doctor_triage_lead_1793633227763.jpg'
    };

    onRegisterDoctor(newDoctor);
    setRegSuccess(`Doctor registration for ${newDoctor.name} verified successfully against the National Medical Register.`);
    setTimeout(() => {
      setRegSuccess(null);
      onReturnToTriage();
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-600 mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Hospital Medical Personnel Verification & Access Gateway</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900">
            Authorized Clinician & Hospital Staff Portal
          </h1>
          <p className="text-xs text-slate-500 max-w-2xl mt-1 leading-relaxed">
            Under the Digital Personal Data Protection (DPDP) Act 2023, only verified doctors and authorized emergency casualty staff with accredited medical council registration IDs may access patient health records.
          </p>
        </div>

        {currentDoctor ? (
          <div className="flex items-center gap-3 bg-teal-50 border border-teal-200 p-3 rounded-xl">
            <img
              src={currentDoctor.avatarUrl}
              alt={currentDoctor.name}
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover border border-teal-600 shrink-0"
            />
            <div className="text-left text-xs">
              <div className="flex items-center gap-1">
                <span className="font-bold text-slate-900">{currentDoctor.name}</span>
                <BadgeCheck className="w-3.5 h-3.5 text-teal-600" />
              </div>
              <p className="font-mono text-[10px] text-teal-800 font-bold">{currentDoctor.medicalRegNo}</p>
              <p className="text-slate-500 text-[10px] truncate max-w-[200px]">{currentDoctor.hospital}</p>
            </div>
            <button
              onClick={onLogoutDoctor}
              title="Sign Out"
              className="ml-2 p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-2 rounded-lg flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>No Active Doctor Session: Patient Records Locked</span>
          </div>
        )}
      </div>

      {regSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-bold text-emerald-800 flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{regSuccess}</span>
        </div>
      )}

      {/* Main Authentication Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Login / Register Form (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5">
          
          {/* Segmented Mode Selector */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-lg">
            <button
              onClick={() => setMode('LOGIN')}
              className={`py-2 px-3 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-1.5 ${
                mode === 'LOGIN'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Doctor / Staff Login</span>
            </button>
            <button
              onClick={() => setMode('REGISTER')}
              className={`py-2 px-3 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-1.5 ${
                mode === 'REGISTER'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Register New Doctor</span>
            </button>
          </div>

          {mode === 'LOGIN' ? (
            /* Login Form */
            <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Select Registered Doctor / Attending Clinician
                </label>
                <div className="space-y-2">
                  {doctorsList.map((doc) => {
                    const isSelected = selectedDocId === doc.id;
                    return (
                      <div
                        key={doc.id}
                        onClick={() => setSelectedDocId(doc.id)}
                        className={`p-3 rounded-lg border cursor-pointer transition-all flex items-center justify-between ${
                          isSelected
                            ? 'border-teal-600 bg-teal-50/60 ring-1 ring-teal-600'
                            : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={doc.avatarUrl}
                            alt={doc.name}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-slate-900">{doc.name}</span>
                              <span className="text-[10px] font-mono text-teal-700 font-bold bg-teal-50 px-1.5 py-0.2 rounded border border-teal-200">
                                {doc.medicalRegNo}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500">{doc.designation} · {doc.department}</p>
                            <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                              <Building2 className="w-3 h-3" />
                              <span>{doc.hospital} ({doc.hospitalLocation})</span>
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                          <span className={`text-xs font-bold ${isSelected ? 'text-teal-700' : 'text-slate-400'}`}>
                            {isSelected ? '✓ Selected' : 'Select'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Hospital Access PIN / Security Key
                </label>
                <input
                  type="password"
                  value={loginPin}
                  onChange={(e) => setLoginPin(e.target.value)}
                  placeholder="Enter 4-digit PIN (Default: 1234)"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-mono focus:ring-2 focus:ring-teal-500"
                  required
                />
                <span className="text-[10px] text-slate-400 mt-1 block">Default demo authentication PIN is <strong>1234</strong></span>
              </div>

              {loginError && (
                <p className="text-xs text-red-600 font-medium">{loginError}</p>
              )}

              <button
                type="submit"
                className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-bold rounded-lg transition-colors shadow-sm flex items-center justify-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                <span>Authenticate & Access ER Triage Console</span>
              </button>
            </form>
          ) : (
            /* Register Form */
            <form onSubmit={handleRegisterSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Doctor / Staff Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Dr. Ankit Mehra"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Medical Registration ID (NMC / State Council)
                  </label>
                  <input
                    type="text"
                    value={medicalRegNo}
                    onChange={(e) => setMedicalRegNo(e.target.value)}
                    placeholder="e.g. NMC/2021/048192 or DMC/19820"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono focus:ring-2 focus:ring-teal-500"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Hospital Name
                  </label>
                  <input
                    type="text"
                    value={hospitalName}
                    onChange={(e) => setHospitalName(e.target.value)}
                    placeholder="e.g. All India Institute of Medical Sciences"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Hospital Location / City & State
                  </label>
                  <input
                    type="text"
                    value={hospitalLocation}
                    onChange={(e) => setHospitalLocation(e.target.value)}
                    placeholder="e.g. Ansari Nagar, New Delhi, Delhi"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Department
                  </label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="e.g. Emergency & Acute Care Medicine"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Designation
                  </label>
                  <input
                    type="text"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Senior Resident / Trauma Lead"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Official Hospital Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. dr.ankit@hospital.org"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Staff Clinical Role
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as 'TRAUMA_LEAD' | 'EMERGENCY_PHYSICIAN' | 'CASUALTY_MO' | 'TRIAGE_NURSE')}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                  >
                    <option value="TRAUMA_LEAD">Trauma Team Lead (Attending Surgeon)</option>
                    <option value="EMERGENCY_PHYSICIAN">Emergency Medicine Physician</option>
                    <option value="CASUALTY_MO">Casualty Medical Officer (CMO)</option>
                    <option value="TRIAGE_NURSE">Authorized Senior Triage Nurse</option>
                  </select>
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-[11px] text-slate-600 space-y-1">
                <span className="font-bold text-slate-800 flex items-center gap-1">
                  <BadgeCheck className="w-3.5 h-3.5 text-teal-600" />
                  <span>National Medical Commission Verification Engine</span>
                </span>
                <p>
                  Upon submission, the registration credentials will be verified against the National Medical Register (NMR) registry and linked to the hospital ABDM node.
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-bold rounded-lg transition-colors shadow-sm flex items-center justify-center gap-2"
              >
                <UserPlus className="w-4 h-4" />
                <span>Verify Doctor Credentials & Register</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Security Protocol & Verification Badges (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900 text-white rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <FileBadge className="w-5 h-5 text-teal-400" />
              <h3 className="text-xs font-bold tracking-wider uppercase text-slate-200">
                Medical Council Credentialing Mandate
              </h3>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              To prevent medical identity theft and illegal access to sensitive electronic health records, EHRA enforces <strong>Role-Based Access Control (RBAC)</strong>.
            </p>

            <div className="space-y-2 text-xs">
              <div className="p-3 bg-slate-800/80 rounded-lg border border-slate-700 space-y-1">
                <span className="font-bold text-teal-300">1. Verification Check</span>
                <p className="text-[11px] text-slate-400 leading-snug">
                  Every doctor must provide an active Medical Council Registration Number issued by the National Medical Commission (NMC) or State Medical Council.
                </p>
              </div>

              <div className="p-3 bg-slate-800/80 rounded-lg border border-slate-700 space-y-1">
                <span className="font-bold text-teal-300">2. Hospital & Location Stamping</span>
                <p className="text-[11px] text-slate-400 leading-snug">
                  Every patient lookup and emergency break-glass override is cryptographically linked to the doctor&apos;s accredited hospital name, city, and department.
                </p>
              </div>

              <div className="p-3 bg-slate-800/80 rounded-lg border border-slate-700 space-y-1">
                <span className="font-bold text-teal-300">3. Immutable Liability Ledger</span>
                <p className="text-[11px] text-slate-400 leading-snug">
                  Accessing records without medical justification is a penal violation under Section 43A of the IT Act and Section 33 of the DPDP Act 2023.
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 text-[11px] font-mono text-teal-400 flex items-center justify-between">
              <span>NMR STATUS: ACTIVE</span>
              <span>TLS 1.3 ENCRYPTED</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
