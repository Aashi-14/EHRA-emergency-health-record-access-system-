import React, { useState } from 'react';
import { 
  Lock, 
  ShieldCheck, 
  Key, 
  Server, 
  Database, 
  AlertTriangle, 
  CheckCircle2, 
  FileCheck, 
  Scale, 
  ArrowRight,
  EyeOff,
  Cpu
} from 'lucide-react';
import { maskAadhaar, computeBlockHash, generateVirtualHealthToken } from '../utils/cryptoSim';

export const TokenizationSecurityView: React.FC = () => {
  const [testAadhaar, setTestAadhaar] = useState('648291038921');
  const [testAbha, setTestAbha] = useState('91-8472-1092-8921');

  const masked = maskAadhaar(testAadhaar);
  const virtualToken = generateVirtualHealthToken(testAadhaar, testAbha);
  const hashChainBlock = computeBlockHash(virtualToken, 'GENESIS_BLOCK_NDHM_ROOT');

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-semibold text-teal-600 mb-1">
          <Lock className="w-4 h-4" />
          <span>Statutory Compliance & Security Architecture</span>
        </div>
        <h1 className="text-xl font-bold text-slate-900">
          Aadhaar Tokenization & Legal Framework (DPDP Act 2023)
        </h1>
        <p className="text-xs text-slate-500 max-w-3xl mt-1 leading-relaxed">
          How India&apos;s Ayushman Bharat Digital Mission (ABDM) enables nationwide emergency record access without violating the Aadhaar Act 2016 or the Digital Personal Data Protection (DPDP) Act 2023.
        </p>
      </div>

      {/* Interactive 5-Stage Tokenization Pipeline */}
      <div className="bg-slate-900 rounded-xl p-6 text-white shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-teal-400" />
              <span>Interactive Cryptographic Tokenization Pipeline</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Watch how raw identity is converted into an anonymous federated medical key:
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-teal-400 bg-teal-950/80 px-2.5 py-1 rounded border border-teal-800">
              Zero Raw Storage Guarantee
            </span>
          </div>
        </div>

        {/* Input Test Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
          <div>
            <label className="block text-slate-400 font-mono text-[11px] mb-1">
              Raw 12-Digit Citizen Aadhaar (Only entered at enrollment)
            </label>
            <input
              type="text"
              value={testAadhaar}
              onChange={(e) => setTestAadhaar(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 font-mono text-white text-xs focus:outline-none focus:border-teal-500"
            />
          </div>
          <div>
            <label className="block text-slate-400 font-mono text-[11px] mb-1">
              Linked ABHA Identifier (Ayushman Bharat Health Account)
            </label>
            <input
              type="text"
              value={testAbha}
              onChange={(e) => setTestAbha(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 font-mono text-white text-xs focus:outline-none focus:border-teal-500"
            />
          </div>
        </div>

        {/* 5-Stage Visual Workflow */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          
          {/* Stage 1 */}
          <div className="bg-slate-800/80 p-3.5 rounded-lg border border-slate-700/60 space-y-2">
            <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-300 flex items-center justify-center font-bold text-xs">
              1
            </div>
            <h4 className="text-xs font-bold text-white">Physical Card Scan</h4>
            <p className="text-[11px] text-slate-400 leading-snug">
              Scanner reads UIDAI 2048-bit digitally signed 2D QR code on citizen card.
            </p>
            <div className="pt-1 border-t border-slate-700">
              <span className="text-[10px] text-slate-400 block font-mono">UIDAI Masked:</span>
              <span className="font-mono text-xs text-amber-300 font-bold">{masked}</span>
            </div>
          </div>

          {/* Stage 2 */}
          <div className="bg-slate-800/80 p-3.5 rounded-lg border border-slate-700/60 space-y-2">
            <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-300 flex items-center justify-center font-bold text-xs">
              2
            </div>
            <h4 className="text-xs font-bold text-white">AUA / KUA Proxy</h4>
            <p className="text-[11px] text-slate-400 leading-snug">
              Hardware Security Module (HSM) verifies digital signature without leaking biometric raw data.
            </p>
            <div className="pt-1 border-t border-slate-700">
              <span className="text-[10px] text-slate-400 block font-mono">Status:</span>
              <span className="font-mono text-xs text-emerald-400 font-bold">Signature Verified</span>
            </div>
          </div>

          {/* Stage 3 */}
          <div className="bg-slate-800/80 p-3.5 rounded-lg border border-slate-700/60 space-y-2">
            <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-300 flex items-center justify-center font-bold text-xs">
              3
            </div>
            <h4 className="text-xs font-bold text-white">Virtual Health Token</h4>
            <p className="text-[11px] text-slate-400 leading-snug">
              UIDAI issues an ephemeral cryptographic token (VHT) linked to the citizen&apos;s ABHA ID.
            </p>
            <div className="pt-1 border-t border-slate-700">
              <span className="text-[10px] text-slate-400 block font-mono">Generated VHT:</span>
              <span className="font-mono text-[10px] text-teal-300 truncate block">{virtualToken}</span>
            </div>
          </div>

          {/* Stage 4 */}
          <div className="bg-slate-800/80 p-3.5 rounded-lg border border-slate-700/60 space-y-2">
            <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-300 flex items-center justify-center font-bold text-xs">
              4
            </div>
            <h4 className="text-xs font-bold text-white">HIE Pointers Discovery</h4>
            <p className="text-[11px] text-slate-400 leading-snug">
              National Health Claims Exchange queries decentralized registry for hospital record pointers.
            </p>
            <div className="pt-1 border-t border-slate-700">
              <span className="text-[10px] text-slate-400 block font-mono">Found Records:</span>
              <span className="font-mono text-xs text-emerald-400 font-bold">3 Hospital Nodes</span>
            </div>
          </div>

          {/* Stage 5 */}
          <div className="bg-slate-800/80 p-3.5 rounded-lg border border-slate-700/60 space-y-2">
            <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-300 flex items-center justify-center font-bold text-xs">
              5
            </div>
            <h4 className="text-xs font-bold text-white">Direct HL7 FHIR Stream</h4>
            <p className="text-[11px] text-slate-400 leading-snug">
              Remote hospital systems stream encrypted clinical records directly to attending ER screen.
            </p>
            <div className="pt-1 border-t border-slate-700">
              <span className="text-[10px] text-slate-400 block font-mono">Transmission:</span>
              <span className="font-mono text-xs text-emerald-400 font-bold">TLS 1.3 / E2EE</span>
            </div>
          </div>
        </div>

        {/* Cryptographic Proof Hash */}
        <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-[11px] font-mono flex items-center justify-between text-slate-400">
          <span>SHA-256 SESSION PROOF:</span>
          <span className="text-teal-400 truncate max-w-md">{hashChainBlock}</span>
        </div>
      </div>

      {/* Legal & Regulatory Breakdown (The Core Answers) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Card 1: Aadhaar Act 2016 Constraints */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-slate-900">
            <Scale className="w-5 h-5 text-red-600" />
            <h3 className="text-sm font-bold">The Aadhaar Act, 2016 & Supreme Court Ruling</h3>
          </div>

          <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
            <div className="p-3 bg-red-50 rounded-lg border border-red-200 text-red-950 space-y-1">
              <strong className="block text-red-800">Critical Legal Constraint:</strong>
              <p>
                Section 29 of the Aadhaar Act strictly prohibits the publishing, displaying, or sharing of raw 12-digit Aadhaar numbers and core biometrics. Storing raw Aadhaar as a database foreign key in private or public hospital systems is illegal.
              </p>
            </div>

            <p>
              <strong>Why Supreme Court Justice K.S. Puttaswamy (2018) matters:</strong> The Constitution Bench prohibited mandatory linking of Aadhaar to private services. However, voluntary identification for healthcare under certified government welfare schemes (like Ayushman Bharat PM-JAY) is permitted through <strong>Virtual IDs (VID)</strong> or <strong>ABHA accounts</strong>.
            </p>

            <ul className="list-disc pl-4 space-y-1 text-slate-700">
              <li>Raw Aadhaar is never stored in hospital EHR databases.</li>
              <li>Only masked Aadhaar (`XXXX-XXXX-1234`) is visible in UI.</li>
              <li>ABHA ID serves as the open healthcare interoperability standard.</li>
            </ul>
          </div>
        </div>

        {/* Card 2: DPDP Act 2023 Emergency Exemptions */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-slate-900">
            <ShieldCheck className="w-5 h-5 text-teal-600" />
            <h3 className="text-sm font-bold">Digital Personal Data Protection Act, 2023 (DPDP)</h3>
          </div>

          <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
            <div className="p-3 bg-teal-50 rounded-lg border border-teal-200 text-teal-950 space-y-1">
              <strong className="block text-teal-800">Section 7(d) Emergency Medical Exemption:</strong>
              <p>
                The DPDP Act allows processing of personal data without consent: <em>&quot;for responding to a medical emergency involving a threat to the life or immediate threat to the health of the Data Principal or any other individual.&quot;</em>
              </p>
            </div>

            <p>
              This statutory provision provides the exact legal foundation for our <strong>Break-Glass ER Protocol</strong>:
            </p>

            <ul className="list-disc pl-4 space-y-1 text-slate-700">
              <li><strong>Life-Threatening Criterion:</strong> Patient is comatose, in cardiac arrest, severe trauma, or unable to communicate consent.</li>
              <li><strong>Attending Doctor Liability:</strong> The accessing physician&apos;s National Medical Commission (NMC) registration number is recorded with an immutable timestamp.</li>
              <li><strong>Post-Access Kin Alert:</strong> As soon as emergency records are accessed, an automated notification is dispatched to next-of-kin.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Architecture Comparison: Centralized vs Federated */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900">
          Architecture Comparison: Why Federated Wins Over Centralized
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
            <div className="flex items-center gap-2 text-red-700 font-bold">
              <AlertTriangle className="w-4 h-4" />
              <span>Centralized Database (Fragile Anti-Pattern)</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Storing all 1.4 billion citizens&apos; X-rays, lab tests, and clinical notes in one single government data lake creates a catastrophic honeypot target for nation-state cyberattacks, single points of failure, and latency bottlenecks.
            </p>
          </div>

          <div className="p-4 bg-teal-50/60 rounded-lg border border-teal-200 space-y-2">
            <div className="flex items-center gap-2 text-teal-800 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Federated HIE + FHIR (ABDM Standard)</span>
            </div>
            <p className="text-slate-700 leading-relaxed">
              Hospitals retain sovereign control of their electronic health records. The central network acts purely as a routing gateway, indexing pointers. When an emergency happens, the records are pulled directly on-demand in milliseconds.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
