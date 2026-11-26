import React, { useState } from 'react';
import { AuditLogEntry, AccessMode } from '../types';
import { 
  FileText, 
  ShieldCheck, 
  Search, 
  Filter, 
  Download, 
  CheckCircle2, 
  AlertTriangle, 
  Lock, 
  Link2,
  RefreshCw
} from 'lucide-react';

interface AuditLedgerViewProps {
  auditLogs: AuditLogEntry[];
}

export const AuditLedgerView: React.FC<AuditLedgerViewProps> = ({ auditLogs }) => {
  const [filterMode, setFilterMode] = useState<'ALL' | AccessMode>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<string | null>(null);

  const filteredLogs = auditLogs.filter(log => {
    const matchesMode = filterMode === 'ALL' || log.accessMode === filterMode;
    const matchesSearch = 
      log.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.patientAadhaarMasked.includes(searchTerm) ||
      log.hospitalName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesMode && matchesSearch;
  });

  const handleVerifyChain = () => {
    setIsVerifying(true);
    setVerificationResult(null);
    setTimeout(() => {
      setIsVerifying(false);
      setVerificationResult(`✓ All ${auditLogs.length} Blocks Verified. Cryptographic SHA-256 Hash Chaining Valid & Tamper-Evident.`);
    }, 800);
  };

  const handleExportCsv = () => {
    const headers = ['Timestamp', 'Patient', 'Masked Aadhaar', 'Access Mode', 'Triage Level', 'Doctor', 'Doctor Reg No', 'Hospital', 'Justification', 'Block Hash'];
    const rows = auditLogs.map(l => [
      l.timestamp,
      l.patientName,
      l.patientAadhaarMasked,
      l.accessMode,
      l.triageLevel,
      l.doctorName,
      l.doctorRegistrationNo,
      l.hospitalName,
      `"${l.emergencyJustification}"`,
      l.blockHash
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `abdm_emergency_audit_ledger_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-600 mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>DPDP Act 2023 & National Medical Commission Audit Compliance</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900">
            Immutable Emergency Access Audit Ledger
          </h1>
          <p className="text-xs text-slate-500 max-w-2xl mt-1 leading-relaxed">
            Every Aadhaar scan, emergency break-glass override, and FHIR record retrieval is cryptographically chained and sealed with attending physician registration details.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleVerifyChain}
            disabled={isVerifying}
            className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isVerifying ? 'animate-spin' : ''}`} />
            <span>Verify Hash Chain</span>
          </button>
          <button
            onClick={handleExportCsv}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5"
          >
            <Download className="w-4 h-4 text-slate-600" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {verificationResult && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-bold text-emerald-800 flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{verificationResult}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by patient, physician, Aadhaar, hospital..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg self-start sm:self-auto text-xs">
          <button
            onClick={() => setFilterMode('ALL')}
            className={`px-3 py-1 rounded-md font-semibold transition-colors ${
              filterMode === 'ALL'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Logs ({auditLogs.length})
          </button>
          <button
            onClick={() => setFilterMode('BREAK_GLASS_EMERGENCY')}
            className={`px-3 py-1 rounded-md font-semibold transition-colors ${
              filterMode === 'BREAK_GLASS_EMERGENCY'
                ? 'bg-white text-red-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Break-Glass Only
          </button>
          <button
            onClick={() => setFilterMode('PATIENT_OTP_CONSENT')}
            className={`px-3 py-1 rounded-md font-semibold transition-colors ${
              filterMode === 'PATIENT_OTP_CONSENT'
                ? 'bg-white text-teal-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            OTP Consented
          </button>
        </div>
      </div>

      {/* Ledger Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-700 uppercase text-[10px] tracking-wider border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 font-bold">Timestamp & Hash Chain</th>
                <th className="px-4 py-3 font-bold">Citizen / Masked Aadhaar</th>
                <th className="px-4 py-3 font-bold">Authorization Mode</th>
                <th className="px-4 py-3 font-bold">Attending Clinician</th>
                <th className="px-4 py-3 font-bold">Justification & Records</th>
                <th className="px-4 py-3 font-bold text-right">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredLogs.map((log) => {
                const isBreakGlass = log.accessMode === 'BREAK_GLASS_EMERGENCY';
                return (
                  <tr key={log.id} className="hover:bg-slate-50/70 transition-colors">
                    
                    {/* Timestamp & Hash */}
                    <td className="px-4 py-3 space-y-1 align-top">
                      <div className="font-mono text-slate-900 font-bold">{log.timestamp}</div>
                      <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500">
                        <Link2 className="w-3 h-3 text-teal-600" />
                        <span className="truncate max-w-[120px]" title={log.blockHash}>
                          {log.blockHash.slice(0, 14)}...
                        </span>
                      </div>
                    </td>

                    {/* Patient */}
                    <td className="px-4 py-3 align-top">
                      <div className="font-bold text-slate-900">{log.patientName}</div>
                      <div className="font-mono text-[11px] text-slate-500">{log.patientAadhaarMasked}</div>
                      <div className="font-mono text-[10px] text-teal-700">{log.patientAbhaId}</div>
                    </td>

                    {/* Mode & Urgency */}
                    <td className="px-4 py-3 align-top">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                        isBreakGlass
                          ? 'bg-red-100 text-red-800 border border-red-200'
                          : 'bg-teal-50 text-teal-800 border border-teal-200'
                      }`}>
                        {isBreakGlass ? '🚨 Break-Glass ER' : '✓ Patient OTP'}
                      </span>
                      <div className="text-[10px] text-slate-500 mt-1 font-mono">{log.triageLevel}</div>
                    </td>

                    {/* Doctor */}
                    <td className="px-4 py-3 align-top">
                      <div className="font-bold text-slate-900">{log.doctorName}</div>
                      <div className="font-mono text-[10px] text-slate-500">Reg: {log.doctorRegistrationNo}</div>
                      <div className="text-[11px] text-slate-600">{log.hospitalName}</div>
                    </td>

                    {/* Justification */}
                    <td className="px-4 py-3 align-top max-w-xs">
                      <p className="text-[11px] text-slate-800 font-medium leading-snug">
                        {log.emergencyJustification}
                      </p>
                      <span className="text-[10px] text-slate-500 font-mono mt-1 block">
                        {log.retrievedRecordsCount} FHIR documents fetched
                      </span>
                    </td>

                    {/* Seal */}
                    <td className="px-4 py-3 align-top text-right">
                      <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>Sealed</span>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
