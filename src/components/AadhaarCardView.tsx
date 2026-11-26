import React, { useState } from 'react';
import { Patient } from '../types';
import { QrCode, Shield, CheckCircle, Copy, Check } from 'lucide-react';
import { encodeSecureAadhaarQrPayload } from '../utils/cryptoSim';

interface AadhaarCardViewProps {
  patient: Patient;
  onScanThisCard?: (patient: Patient) => void;
  variant?: 'aadhaar' | 'abha' | 'both';
  compact?: boolean;
}

export const AadhaarCardView: React.FC<AadhaarCardViewProps> = ({
  patient,
  onScanThisCard,
  variant = 'both',
  compact = false
}) => {
  const [activeCard, setActiveCard] = useState<'aadhaar' | 'abha'>(
    variant === 'abha' ? 'abha' : 'aadhaar'
  );
  const [copied, setCopied] = useState(false);

  const qrPayload = encodeSecureAadhaarQrPayload({
    maskedAadhaar: patient.maskedAadhaar,
    fullName: patient.fullName,
    gender: patient.gender,
    dateOfBirth: patient.dateOfBirth,
    abhaId: patient.abhaId,
    bloodGroup: patient.emergencySummary.bloodGroup
  });

  const copyPayload = () => {
    navigator.clipboard.writeText(qrPayload);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-3">
      {variant === 'both' && !compact && (
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg self-start">
          <button
            onClick={() => setActiveCard('aadhaar')}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
              activeCard === 'aadhaar'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Aadhaar Card (UIDAI)
          </button>
          <button
            onClick={() => setActiveCard('abha')}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
              activeCard === 'abha'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ABHA Health Card (NDHM)
          </button>
        </div>
      )}

      {/* Physical Card Container */}
      <div className="relative group perspective">
        {activeCard === 'aadhaar' ? (
          /* Official UIDAI Aadhaar Physical Card Style */
          <div className="w-full max-w-[460px] bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden font-sans select-none text-slate-800 transition-all hover:shadow-lg">
            {/* Top National Header */}
            <div className="bg-gradient-to-r from-amber-500 via-white to-emerald-600 p-[2px]">
              <div className="bg-white px-4 py-2 flex items-center justify-between border-b border-slate-100">
                <div className="flex items-center gap-2">
                  {/* Ashoka Emblem Vector */}
                  <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center p-0.5">
                    <svg viewBox="0 0 24 24" className="w-full h-full fill-amber-700">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-800 leading-tight">भारत सरकार</p>
                    <p className="text-[11px] font-bold text-slate-900 leading-tight">GOVERNMENT OF INDIA</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-[9px] font-semibold text-red-600 leading-tight">विशिष्ट पहचान प्राधिकरण</p>
                  <p className="text-[9px] font-semibold text-slate-700 leading-tight">Unique Identification Authority of India</p>
                </div>
              </div>
            </div>

            {/* Card Body */}
            <div className="p-4 bg-gradient-to-br from-slate-50/70 via-white to-amber-50/30 relative">
              {/* Subtle Guilloche Watermark Icon */}
              <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
                <Shield className="w-48 h-48" />
              </div>

              <div className="flex items-start gap-4">
                {/* Photo & QR */}
                <div className="flex flex-col items-center gap-2">
                  <div className="w-20 h-24 rounded-md border border-slate-300 overflow-hidden bg-slate-200 shadow-sm relative">
                    <img
                      src={patient.photoUrl}
                      alt={patient.fullName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 inset-x-0 bg-red-600 text-white text-[8px] font-bold text-center py-0.5">
                      UIDAI SECURE
                    </div>
                  </div>
                  
                  {/* Blood Group Tag */}
                  <span className="text-[10px] font-bold text-red-700 bg-red-50 border border-red-200 px-2 py-0.5 rounded">
                    {patient.emergencySummary.bloodGroup}
                  </span>
                </div>

                {/* Demographics */}
                <div className="flex-1 space-y-1.5 min-w-0">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">नाम / Name</span>
                    <h3 className="text-base font-bold text-slate-900 truncate">{patient.fullName}</h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block">जन्म तिथि / DOB</span>
                      <p className="font-semibold text-slate-800 font-mono text-[12px]">{patient.dateOfBirth}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block">लिंग / Gender</span>
                      <p className="font-semibold text-slate-800">{patient.gender}</p>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">ABHA ID (Linked)</span>
                    <p className="font-mono text-xs font-semibold text-teal-700">{patient.abhaAddress}</p>
                  </div>
                </div>

                {/* Interactive Scannable QR Matrix */}
                <div className="flex flex-col items-center gap-1 shrink-0">
                  <div 
                    onClick={copyPayload}
                    title="Click to copy encrypted QR payload"
                    className="p-1.5 bg-white border border-slate-300 rounded-md shadow-sm hover:border-teal-500 cursor-pointer transition-all"
                  >
                    <div className="w-16 h-16 bg-slate-950 p-1 flex items-center justify-center rounded">
                      <QrCode className="w-full h-full text-white" />
                    </div>
                  </div>
                  <span className="text-[9px] font-mono text-slate-500">UIDAI-QR</span>
                </div>
              </div>

              {/* Aadhaar Number Strip */}
              <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between">
                <div>
                  <p className="text-[9px] uppercase tracking-wider text-slate-400 font-medium">मेरा आधार, मेरी पहचान</p>
                  <p className="font-mono font-bold text-lg tracking-widest text-slate-900">
                    {patient.maskedAadhaar}
                  </p>
                </div>
                
                {onScanThisCard && (
                  <button
                    onClick={() => onScanThisCard(patient)}
                    className="px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors flex items-center gap-1.5"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>Scan In ER</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Official ABHA (Ayushman Bharat Digital Mission) Health Card Style */
          <div className="w-full max-w-[460px] bg-gradient-to-br from-teal-900 via-slate-900 to-teal-950 text-white rounded-xl shadow-md border border-teal-800/50 overflow-hidden font-sans select-none transition-all hover:shadow-lg">
            {/* National Health Authority Header */}
            <div className="px-4 py-2.5 bg-teal-800/40 border-b border-teal-700/30 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-teal-500/20 border border-teal-400/30 flex items-center justify-center">
                  <Shield className="w-3.5 h-3.5 text-teal-300" />
                </div>
                <div>
                  <p className="text-[9px] text-teal-200/80 tracking-widest uppercase font-semibold">National Health Authority</p>
                  <p className="text-[11px] font-bold text-white tracking-wide">Ayushman Bharat Health Account</p>
                </div>
              </div>
              <span className="text-[10px] font-mono bg-teal-500/20 text-teal-300 border border-teal-500/30 px-2 py-0.5 rounded">
                ABDM Verified
              </span>
            </div>

            {/* ABHA Card Body */}
            <div className="p-4 space-y-3">
              <div className="flex items-center gap-4">
                <div className="w-16 h-20 rounded-md overflow-hidden border border-teal-500/30 bg-slate-800 shadow-sm shrink-0">
                  <img
                    src={patient.photoUrl}
                    alt={patient.fullName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <span className="text-[10px] text-teal-300/80 uppercase tracking-wider block">Patient Name</span>
                  <h3 className="text-base font-bold text-white truncate">{patient.fullName}</h3>
                  
                  <div className="mt-1 flex items-center gap-4 text-xs text-slate-300">
                    <div>
                      <span className="text-[9px] text-slate-400 block">Gender</span>
                      <span className="font-medium text-white">{patient.gender}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-400 block">DOB</span>
                      <span className="font-mono text-white text-[11px]">{patient.dateOfBirth}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-400 block">Blood Group</span>
                      <span className="font-bold text-red-400">{patient.emergencySummary.bloodGroup}</span>
                    </div>
                  </div>
                </div>

                <div className="w-16 h-16 bg-white p-1 rounded-md shrink-0 flex items-center justify-center">
                  <QrCode className="w-full h-full text-slate-900" />
                </div>
              </div>

              {/* ABHA Number & Address */}
              <div className="pt-2 border-t border-teal-800/40 flex items-center justify-between">
                <div>
                  <span className="text-[9px] text-teal-300/80 uppercase tracking-wider block">ABHA Number</span>
                  <p className="font-mono text-sm font-bold text-white tracking-wider">{patient.abhaId}</p>
                  <p className="text-[11px] font-mono text-teal-300">{patient.abhaAddress}</p>
                </div>

                {onScanThisCard && (
                  <button
                    onClick={() => onScanThisCard(patient)}
                    className="px-3 py-1.5 bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold rounded-lg shadow-sm transition-colors flex items-center gap-1.5"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>Scan In ER</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Copy payload helper */}
      <div className="flex items-center justify-between text-[11px] text-slate-500 px-1">
        <span>Linked via UIDAI eKYC Vault</span>
        <button
          onClick={copyPayload}
          className="flex items-center gap-1 hover:text-slate-800 transition-colors"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? 'Copied QR Payload' : 'Copy Scannable Payload'}</span>
        </button>
      </div>
    </div>
  );
};
