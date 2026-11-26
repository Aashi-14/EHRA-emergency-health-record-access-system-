import React, { useState, useEffect, useRef } from 'react';
import { 
  Patient, 
  TriageUrgency, 
  AccessMode, 
  AttendingDoctor 
} from '../types';
import { 
  Camera, 
  CameraOff, 
  AlertTriangle, 
  ShieldAlert, 
  CheckCircle2, 
  Heart, 
  Zap, 
  Phone, 
  Send, 
  UserCheck, 
  Clock, 
  FileCheck, 
  ArrowRight,
  Sparkles,
  Info,
  KeyRound,
  ExternalLink,
  Activity,
  Stethoscope,
  BadgeCheck
} from 'lucide-react';
import { validateVerhoeff, maskAadhaar, formatAadhaar } from '../utils/cryptoSim';

interface ScannerTriageViewProps {
  patients: Patient[];
  selectedPatient: Patient | null;
  onSelectPatient: (patient: Patient) => void;
  attendingDoctor: AttendingDoctor | null;
  onAuthorizeEmergencyAccess: (
    patient: Patient,
    mode: AccessMode,
    urgency: TriageUrgency,
    justification: string
  ) => void;
  authorizedSession: {
    patientId: string;
    mode: AccessMode;
    urgency: TriageUrgency;
    authorizedAt: string;
    justification: string;
  } | null;
  onNavigateToFederatedEhr: () => void;
  onSendKinAlert: (contactName: string, phone: string, patientName: string) => void;
  onOpenStaffPortal?: () => void;
}

export const ScannerTriageView: React.FC<ScannerTriageViewProps> = ({
  patients,
  selectedPatient,
  onSelectPatient,
  attendingDoctor,
  onAuthorizeEmergencyAccess,
  authorizedSession,
  onNavigateToFederatedEhr,
  onSendKinAlert,
  onOpenStaffPortal
}) => {
  const [useCamera, setUseCamera] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [manualInput, setManualInput] = useState('');
  const [manualError, setManualError] = useState<string | null>(null);
  const [triageUrgency, setTriageUrgency] = useState<TriageUrgency>('RED_CRITICAL');
  const [accessMode, setAccessMode] = useState<AccessMode>('BREAK_GLASS_EMERGENCY');
  const [emergencyReason, setEmergencyReason] = useState('Unconscious / Polytrauma (GCS < 8)');
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [otpSimCode, setOtpSimCode] = useState('849201');
  const [isScanningAnimation, setIsScanningAnimation] = useState(false);
  const [lastSmsSentTo, setLastSmsSentTo] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Stop camera on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const handleToggleCamera = async () => {
    if (useCamera) {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
      setUseCamera(false);
      setCameraError(null);
    } else {
      try {
        setCameraError(null);
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' }
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setUseCamera(true);
      } catch (err: unknown) {
        const error = err as Error;
        setCameraError(error?.message || 'Camera permission denied or camera not found. Using high-fidelity optical simulation mode.');
        setUseCamera(false);
      }
    }
  };

  const handleQuickScan = (patient: Patient) => {
    setIsScanningAnimation(true);
    setTimeout(() => {
      onSelectPatient(patient);
      setIsScanningAnimation(false);
      setManualInput(patient.rawAadhaar);
      setManualError(null);
      setOtpSent(false);
      setOtpInput('');
    }, 600);
  };

  const handleManualSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = manualInput.replace(/\D/g, '');
    if (clean.length !== 12) {
      setManualError('Please enter a valid 12-digit Aadhaar number');
      return;
    }

    const isValidVerhoeff = validateVerhoeff(clean);
    // Find matching patient
    const matched = patients.find(p => p.rawAadhaar === clean);
    if (matched) {
      onSelectPatient(matched);
      setManualError(null);
      setOtpSent(false);
    } else {
      setManualError(`Aadhaar ${formatAadhaar(clean)} (Verhoeff: ${isValidVerhoeff ? 'Valid' : 'Invalid'}) not enrolled in test registry. Try one of the 4 clinical test cards below.`);
    }
  };

  const handleSendOtp = () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setOtpSimCode(code);
    setOtpSent(true);
    setOtpInput(code); // Pre-fill for instant demonstration ease
  };

  const isCurrentPatientAuthorized = 
    authorizedSession && selectedPatient && authorizedSession.patientId === selectedPatient.id;

  const handleAuthorize = () => {
    if (!selectedPatient) return;
    onAuthorizeEmergencyAccess(selectedPatient, accessMode, triageUrgency, emergencyReason);
  };

  const handleKinAlertClick = (name: string, phone: string) => {
    if (!selectedPatient) return;
    onSendKinAlert(name, phone, selectedPatient.fullName);
    setLastSmsSentTo(`${name} (${phone})`);
    setTimeout(() => setLastSmsSentTo(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Trauma Bay Banner with Generated High-Tech ER Image */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 text-white shadow-sm">
        <div className="absolute inset-0 opacity-40 mix-blend-luminosity">
          <img
            src="/src/assets/images/hero_emergency_er_1793633228983.jpg"
            alt="Emergency Trauma Bay"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />

        <div className="relative p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
              <span className="w-2 h-2 rounded-full bg-teal-400" />
              <span>EHRA · Emergency Health Record Access System · ABDM Gateway v2.4</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              EHRA: Emergency Health Record Access System
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Instant retrieval of golden-hour clinical summaries (blood phenotype, fatal drug allergies, active high-risk medications, stent/implants) via federated hospital HL7 FHIR nodes upon scanning citizen credentials.
            </p>
          </div>

          {attendingDoctor ? (
            <div className="flex items-center gap-3 bg-slate-800/90 backdrop-blur-md border border-slate-700/80 p-3 rounded-xl shrink-0">
              <img
                src={attendingDoctor.avatarUrl}
                alt={attendingDoctor.name}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover border border-teal-500/50 shrink-0"
              />
              <div className="text-left text-xs min-w-0">
                <div className="flex items-center gap-1 font-bold text-white">
                  <span>{attendingDoctor.name}</span>
                  <BadgeCheck className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                </div>
                <p className="text-slate-400 font-mono text-[11px] font-bold">{attendingDoctor.medicalRegNo}</p>
                <p className="text-teal-400 text-[10px] font-medium truncate max-w-[190px]">{attendingDoctor.hospital}</p>
                <p className="text-slate-400 text-[9px] truncate max-w-[190px]">{attendingDoctor.hospitalLocation}</p>
              </div>
              {onOpenStaffPortal && (
                <button
                  onClick={onOpenStaffPortal}
                  title="Switch or Register Doctor"
                  className="px-2 py-1 bg-slate-700 hover:bg-slate-600 text-teal-300 text-[10px] font-bold rounded"
                >
                  Switch
                </button>
              )}
            </div>
          ) : (
            <div className="bg-amber-950/80 border border-amber-600/70 p-3.5 rounded-xl text-left text-xs space-y-2 shrink-0 max-w-xs">
              <div className="flex items-center gap-1.5 text-amber-300 font-bold">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Unauthorized Personnel</span>
              </div>
              <p className="text-[11px] text-amber-200 leading-tight">
                DPDP Act requires medical staff authentication to access patient records.
              </p>
              {onOpenStaffPortal && (
                <button
                  onClick={onOpenStaffPortal}
                  className="w-full py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded transition-colors flex items-center justify-center gap-1"
                >
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span>Doctor Sign In / Sign Up</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Grid: Left Scanner & Authorization | Right: Clinical Golden Hour Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Scanner Viewfinder & Identity Resolution (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Card Scanner Box */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-teal-600" />
                <h2 className="text-sm font-bold text-slate-900">Aadhaar Card Scanner</h2>
              </div>
              <button
                onClick={handleToggleCamera}
                className="text-xs font-semibold px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors flex items-center gap-1.5"
              >
                {useCamera ? (
                  <>
                    <CameraOff className="w-3.5 h-3.5 text-red-600" />
                    <span>Stop Camera</span>
                  </>
                ) : (
                  <>
                    <Camera className="w-3.5 h-3.5 text-teal-600" />
                    <span>Use Live Camera</span>
                  </>
                )}
              </button>
            </div>

            {/* Viewfinder Area */}
            <div className="relative aspect-[4/3] bg-slate-950 flex items-center justify-center overflow-hidden">
              {useCamera ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-slate-900 to-slate-950">
                  <div className="w-16 h-16 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center mb-3">
                    <Zap className="w-8 h-8 text-teal-400" />
                  </div>
                  <p className="text-xs font-medium text-slate-300 max-w-xs">
                    Optical scanner active. Align physical Aadhaar QR code or select a pre-loaded emergency trauma profile below.
                  </p>
                </div>
              )}

              {/* Viewfinder Target Reticle */}
              <div className="absolute inset-8 border-2 border-teal-400/40 rounded-xl pointer-events-none flex flex-col justify-between p-2">
                <div className="flex justify-between">
                  <span className="w-4 h-4 border-t-2 border-l-2 border-teal-400" />
                  <span className="w-4 h-4 border-t-2 border-r-2 border-teal-400" />
                </div>
                <div className="flex justify-between">
                  <span className="w-4 h-4 border-b-2 border-l-2 border-teal-400" />
                  <span className="w-4 h-4 border-b-2 border-r-2 border-teal-400" />
                </div>

                {/* Laser Sweep Line */}
                <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_12px_#ef4444] animate-pulse top-1/2 -translate-y-1/2" />
              </div>

              {isScanningAnimation && (
                <div className="absolute inset-0 bg-teal-600/20 backdrop-blur-xs flex items-center justify-center text-white font-bold text-sm tracking-wider">
                  <span className="bg-slate-900/90 px-4 py-2 rounded-lg border border-teal-400 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-teal-400 animate-spin" />
                    DECRYPTING UIDAI QR PAYLOAD...
                  </span>
                </div>
              )}

              {cameraError && (
                <div className="absolute bottom-2 inset-x-2 bg-amber-950/90 border border-amber-600 text-amber-200 text-[11px] p-2 rounded">
                  {cameraError}
                </div>
              )}
            </div>

            {/* Manual 12-digit input */}
            <div className="p-4 bg-slate-50 border-t border-slate-200">
              <form onSubmit={handleManualSearch} className="space-y-2">
                <label className="block text-[11px] font-semibold text-slate-700 uppercase tracking-wider">
                  Direct Aadhaar / ABHA Manual Input
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={manualInput}
                    onChange={(e) => setManualInput(e.target.value)}
                    placeholder="Enter 12-digit Aadhaar number..."
                    className="flex-1 px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Lookup
                  </button>
                </div>
                {manualError && (
                  <p className="text-[11px] text-red-600 font-medium">{manualError}</p>
                )}
              </form>
            </div>
          </div>

          {/* Quick-Select Emergency Clinical Profiles */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900">Pre-Configured Emergency Profiles</span>
              <span className="text-[11px] text-slate-500">Tap to test instant scan</span>
            </div>

            <div className="space-y-2">
              {patients.map((p) => {
                const isSelected = selectedPatient?.id === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => handleQuickScan(p)}
                    className={`w-full text-left p-2.5 rounded-lg border transition-all flex items-center justify-between ${
                      isSelected
                        ? 'border-teal-600 bg-teal-50/60 ring-1 ring-teal-600'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={p.photoUrl}
                        alt={p.fullName}
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-xs text-slate-900 truncate">{p.fullName}</span>
                          <span className="text-[10px] font-mono px-1.5 py-0.2 bg-slate-100 rounded text-slate-600">
                            {p.emergencySummary.bloodGroup}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 truncate">
                          {p.emergencySummary.criticalAllergies[0]?.allergen || 'No fatal allergies'}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[10px] font-mono text-slate-400 block">{p.maskedAadhaar}</span>
                      <span className="text-[10px] font-semibold text-teal-600">
                        {isSelected ? 'Scanned' : 'Scan'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Authorization & Break-Glass Governor */}
          {selectedPatient && (
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-red-600" />
                  <h3 className="text-sm font-bold text-slate-900">Access Authorization Protocol</h3>
                </div>
                <span className="text-[11px] font-mono text-slate-500">DPDP Act §7(d)</span>
              </div>

              {/* Mode Toggle: Break Glass vs OTP */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-lg">
                <button
                  onClick={() => setAccessMode('BREAK_GLASS_EMERGENCY')}
                  className={`py-2 px-3 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-1.5 ${
                    accessMode === 'BREAK_GLASS_EMERGENCY'
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Break-Glass (ER)</span>
                </button>
                <button
                  onClick={() => setAccessMode('PATIENT_OTP_CONSENT')}
                  className={`py-2 px-3 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-1.5 ${
                    accessMode === 'PATIENT_OTP_CONSENT'
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Patient OTP</span>
                </button>
              </div>

              {accessMode === 'BREAK_GLASS_EMERGENCY' ? (
                <div className="space-y-3 bg-red-50/60 p-3.5 rounded-lg border border-red-200">
                  <div className="flex items-start gap-2">
                    <Info className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <p className="text-[11px] text-red-900 leading-relaxed">
                      <strong>Statutory Override:</strong> Permitted strictly under medical emergency circumstances where patient is unresponsive or in critical shock. All access events are cryptographically sealed in the immutable national audit ledger.
                    </p>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-800 uppercase tracking-wider mb-1">
                      Emergency Justification Reason
                    </label>
                    <select
                      value={emergencyReason}
                      onChange={(e) => setEmergencyReason(e.target.value)}
                      className="w-full text-xs bg-white border border-red-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-red-500"
                    >
                      <option value="Unconscious / Polytrauma (GCS < 8)">Unconscious / Polytrauma (GCS &lt; 8)</option>
                      <option value="Severe Acute Anaphylaxis / Airway Compromise">Severe Acute Anaphylaxis / Airway Compromise</option>
                      <option value="Cardiopulmonary Arrest / Active Resuscitation">Cardiopulmonary Arrest / Active Resuscitation</option>
                      <option value="Acute Massive Hemorrhage / Shock Class IV">Acute Massive Hemorrhage / Shock Class IV</option>
                      <option value="Acute Stroke / Thrombolytic Golden Window (< 4.5h)">Acute Stroke / Thrombolytic Golden Window (&lt; 4.5h)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-800 uppercase tracking-wider mb-1">
                      Emergency Triage Urgency Level
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      <button
                        onClick={() => setTriageUrgency('RED_CRITICAL')}
                        className={`text-xs font-bold py-1.5 px-2 rounded border text-center ${
                          triageUrgency === 'RED_CRITICAL'
                            ? 'bg-red-700 text-white border-red-800 shadow-sm'
                            : 'bg-white text-red-700 border-red-200 hover:bg-red-100/50'
                        }`}
                      >
                        Code Red (Resus)
                      </button>
                      <button
                        onClick={() => setTriageUrgency('YELLOW_URGENT')}
                        className={`text-xs font-bold py-1.5 px-2 rounded border text-center ${
                          triageUrgency === 'YELLOW_URGENT'
                            ? 'bg-amber-600 text-white border-amber-700 shadow-sm'
                            : 'bg-white text-amber-700 border-amber-200 hover:bg-amber-100/50'
                        }`}
                      >
                        Yellow (Urgent)
                      </button>
                      <button
                        onClick={() => setTriageUrgency('GREEN_STANDARD')}
                        className={`text-xs font-bold py-1.5 px-2 rounded border text-center ${
                          triageUrgency === 'GREEN_STANDARD'
                            ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                            : 'bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-100/50'
                        }`}
                      >
                        Green (Stable)
                      </button>
                    </div>
                  </div>

                  {attendingDoctor ? (
                    <button
                      onClick={handleAuthorize}
                      className="w-full py-2.5 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white text-xs font-bold rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2"
                    >
                      <AlertTriangle className="w-4 h-4" />
                      <span>Authorize Break-Glass Triage (Signed by {attendingDoctor.name})</span>
                    </button>
                  ) : (
                    <div className="space-y-2 p-3 bg-red-100/70 border border-red-300 rounded-lg text-center">
                      <p className="text-[11px] font-bold text-red-900">
                        Authorization Locked: You must sign in with a valid Doctor Medical Registration ID to access emergency records.
                      </p>
                      {onOpenStaffPortal && (
                        <button
                          type="button"
                          onClick={onOpenStaffPortal}
                          className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
                        >
                          <Stethoscope className="w-3.5 h-3.5 text-teal-400" />
                          <span>Login or Register as Authorized Doctor</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-3 bg-teal-50/50 p-3.5 rounded-lg border border-teal-200">
                  <p className="text-[11px] text-teal-900 leading-relaxed">
                    Standard consent flow dispatches a 6-digit one-time password to patient's Aadhaar-linked mobile: <strong>{selectedPatient.phone}</strong>.
                  </p>

                  {!otpSent ? (
                    <button
                      onClick={handleSendOtp}
                      className="w-full py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Dispatch Aadhaar OTP to Citizen</span>
                    </button>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-teal-800 font-medium">OTP dispatched! (Simulated code: {otpSimCode})</span>
                      </div>
                      <input
                        type="text"
                        value={otpInput}
                        onChange={(e) => setOtpInput(e.target.value)}
                        placeholder="Enter 6-digit OTP..."
                        className="w-full px-3 py-1.5 text-xs font-mono bg-white border border-teal-300 rounded-lg text-center tracking-widest font-bold"
                      />
                      <button
                        onClick={handleAuthorize}
                        className="w-full py-2 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Verify OTP & Grant Record Access</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Golden Hour Triage Summary & Action Console (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          {!selectedPatient ? (
            <div className="bg-white rounded-xl border border-dashed border-slate-300 p-12 text-center flex flex-col items-center justify-center min-h-[460px]">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-4">
                <Activity className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-slate-800">No Patient Scanned</h3>
              <p className="text-xs text-slate-500 max-w-sm mt-1 leading-relaxed">
                Scan an Aadhaar card via the camera viewfinder on the left or tap any pre-configured clinical profile to preview instant hospital record retrieval.
              </p>
            </div>
          ) : !isCurrentPatientAuthorized ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
                <AlertTriangle className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Identity Verified: {selectedPatient.fullName}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Aadhaar {selectedPatient.maskedAadhaar} · ABHA {selectedPatient.abhaId}
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-left text-xs space-y-2 max-w-md mx-auto">
                <div className="flex justify-between">
                  <span className="text-slate-500">Gender / Age:</span>
                  <span className="font-semibold text-slate-800">{selectedPatient.gender} · {selectedPatient.age} yrs</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">ABHA Address:</span>
                  <span className="font-mono text-teal-700 font-semibold">{selectedPatient.abhaAddress}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Linked Hospital Nodes:</span>
                  <span className="font-semibold text-slate-800">{selectedPatient.registeredHospitals.length} Tertiary Facilities</span>
                </div>
              </div>

              <div className="pt-2">
                <p className="text-xs text-slate-600 mb-3">
                  To view medical records, the ER attending doctor must execute <strong>Break-Glass Authorization</strong> or collect <strong>Patient OTP</strong> on the left panel.
                </p>
              </div>
            </div>
          ) : (
            /* Golden Hour Clinical Emergency Triage Dossier */
            <div className="space-y-4">
              
              {/* Authorized Header Card */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedPatient.photoUrl}
                      alt={selectedPatient.fullName}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-xl object-cover border border-slate-300"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-bold text-slate-900">{selectedPatient.fullName}</h2>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Active Triage
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span>{selectedPatient.gender}</span>
                        <span>·</span>
                        <span>{selectedPatient.age} years</span>
                        <span>·</span>
                        <span className="font-mono">{selectedPatient.maskedAadhaar}</span>
                      </div>
                    </div>
                  </div>

                  {/* Navigation Button directly to Federated EMR */}
                  <button
                    onClick={onNavigateToFederatedEhr}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                  >
                    <span>View All Federated Records</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* CRITICAL BLOOD PHENOTYPE & TRANSFUSION DIRECTIVE */}
                <div className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  selectedPatient.emergencySummary.rareBloodAlert
                    ? 'bg-red-50 border-red-300 text-red-950'
                    : 'bg-slate-50 border-slate-200 text-slate-900'
                }`}>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-red-600 text-white flex flex-col items-center justify-center shrink-0 shadow-sm">
                      <Heart className="w-5 h-5 fill-white" />
                      <span className="text-xs font-black tracking-tighter mt-0.5">
                        {selectedPatient.emergencySummary.bloodGroup.split(' ')[0]}
                      </span>
                    </div>

                    <div className="space-y-0.5">
                      <span className="text-[11px] uppercase tracking-wider font-bold text-red-600 block">
                        Blood Group & Rh Phenotype
                      </span>
                      <h4 className="text-lg font-extrabold text-slate-900">
                        {selectedPatient.emergencySummary.bloodGroup}
                      </h4>
                      {selectedPatient.emergencySummary.rareBloodAlert && (
                        <p className="text-xs font-bold text-red-700 leading-tight">
                          {selectedPatient.emergencySummary.rareBloodAlert}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="text-left sm:text-right shrink-0">
                    <span className="text-[11px] text-slate-500 block">Organ Donor Status</span>
                    <span className={`text-xs font-bold ${
                      selectedPatient.emergencySummary.isOrganDonor ? 'text-emerald-700' : 'text-slate-600'
                    }`}>
                      {selectedPatient.emergencySummary.isOrganDonor ? '✓ Registered Organ Donor' : 'Not Registered'}
                    </span>
                  </div>
                </div>

                {/* 2-Column Split: Critical Allergies & High-Risk Medications */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Critical Allergies */}
                  <div className="p-4 rounded-xl bg-red-50/50 border border-red-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-red-700">
                        <AlertTriangle className="w-4 h-4" />
                        <h4 className="text-xs font-bold uppercase tracking-wider">Fatal Drug Allergies</h4>
                      </div>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 bg-red-100 text-red-800 rounded">
                        {selectedPatient.emergencySummary.criticalAllergies.length} Critical
                      </span>
                    </div>

                    <div className="space-y-2">
                      {selectedPatient.emergencySummary.criticalAllergies.map((allergy, idx) => (
                        <div key={idx} className="bg-white p-2.5 rounded-lg border border-red-200 text-xs space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-red-900">{allergy.allergen}</span>
                            <span className="text-[10px] font-extrabold text-red-600 uppercase">
                              {allergy.severity}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 leading-snug">{allergy.reaction}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* High Risk Active Medications */}
                  <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-amber-800">
                        <ShieldAlert className="w-4 h-4" />
                        <h4 className="text-xs font-bold uppercase tracking-wider">High-Risk Active Meds</h4>
                      </div>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 bg-amber-100 text-amber-900 rounded">
                        Surgical Alert
                      </span>
                    </div>

                    <div className="space-y-2">
                      {selectedPatient.emergencySummary.activeHighRiskMeds.map((med, idx) => (
                        <div key={idx} className="bg-white p-2.5 rounded-lg border border-amber-200 text-xs space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-900">{med.name}</span>
                            <span className="font-mono text-[10px] text-slate-500">{med.dosage}</span>
                          </div>
                          <p className="text-[11px] text-red-700 font-medium leading-snug">
                            ⚠ {med.riskAlert}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Chronic Conditions & Implanted Devices */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Chronic Conditions */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Pre-Existing Conditions
                    </h4>
                    <div className="space-y-1.5">
                      {selectedPatient.emergencySummary.chronicConditions.map((cond, idx) => (
                        <div key={idx} className="bg-white p-2 rounded border border-slate-200 text-xs">
                          <p className="font-bold text-slate-900">{cond.condition}</p>
                          <p className="text-[11px] text-slate-500">{cond.notes}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Implanted Devices */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Implants / Foreign Devices
                    </h4>
                    {selectedPatient.emergencySummary.implantedDevices.length === 0 ? (
                      <p className="text-xs text-slate-500 italic bg-white p-2 rounded border border-slate-200">
                        No known implanted cardiac devices, pacemakers, or prosthetic hardware.
                      </p>
                    ) : (
                      <div className="space-y-1.5">
                        {selectedPatient.emergencySummary.implantedDevices.map((dev, idx) => (
                          <div key={idx} className="bg-white p-2 rounded border border-slate-200 text-xs">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-slate-900">{dev.device}</span>
                              <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                                dev.mriSafe ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                              }`}>
                                {dev.mriSafe ? 'MRI Safe' : 'MRI Unsafe'}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-600 font-mono mt-0.5">{dev.model} · Implanted: {dev.implantDate}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Emergency Kin Notification Trigger */}
                <div className="pt-2 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">Emergency Contacts / Next-of-Kin</h4>
                      <p className="text-[11px] text-slate-500">Auto-dispatch hospital trauma admission SMS with 1 click</p>
                    </div>
                    {lastSmsSentTo && (
                      <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 animate-pulse">
                        ✓ SMS Dispatched to {lastSmsSentTo}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedPatient.emergencySummary.emergencyContacts.map((contact, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between gap-3 text-xs"
                      >
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-slate-900">{contact.name}</span>
                            <span className="text-[10px] text-slate-500">({contact.relationship})</span>
                          </div>
                          <span className="font-mono text-slate-600 text-[11px]">{contact.phone}</span>
                        </div>

                        <button
                          onClick={() => handleKinAlertClick(contact.name, contact.phone)}
                          className="px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-[11px] rounded shadow-sm transition-colors flex items-center gap-1 shrink-0"
                        >
                          <Send className="w-3 h-3" />
                          <span>Notify Kin</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Break Glass Audit Stamp */}
                <div className="bg-slate-900 text-slate-300 p-3 rounded-lg text-[11px] font-mono flex items-center justify-between">
                  <div>
                    <span className="text-teal-400 font-bold">SESSION SIGNATURE: </span>
                    <span>ATTENDING {attendingDoctor ? `${attendingDoctor.name} (${attendingDoctor.medicalRegNo}) - ${attendingDoctor.hospital}` : 'AUTHORIZED RESUSCITATION DESK'}</span>
                  </div>
                  <span className="text-slate-400">TIMESTAMP: {authorizedSession?.authorizedAt}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
