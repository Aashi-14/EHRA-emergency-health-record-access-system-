import React, { useState } from 'react';
import { 
  Patient, 
  HospitalNode, 
  FhirClinicalRecord, 
  FhirResourceType, 
  AttendingDoctor 
} from '../types';
import { 
  Database, 
  Server, 
  Activity, 
  FileText, 
  Code, 
  PlusCircle, 
  CheckCircle, 
  Clock, 
  Building2, 
  ChevronRight, 
  Copy, 
  Check, 
  Filter,
  ShieldCheck,
  Stethoscope,
  HeartPulse,
  AlertCircle
} from 'lucide-react';

interface FederatedEhrViewProps {
  patient: Patient;
  hospitals: HospitalNode[];
  records: FhirClinicalRecord[];
  attendingDoctor: AttendingDoctor | null;
  onAddEncounterRecord: (newRecord: FhirClinicalRecord) => void;
  onReturnToTriage: () => void;
  onOpenStaffPortal?: () => void;
}

export const FederatedEhrView: React.FC<FederatedEhrViewProps> = ({
  patient,
  hospitals,
  records,
  attendingDoctor,
  onAddEncounterRecord,
  onReturnToTriage,
  onOpenStaffPortal
}) => {
  const [activeFilter, setActiveFilter] = useState<'ALL' | FhirResourceType>('ALL');
  const [selectedRecord, setSelectedRecord] = useState<FhirClinicalRecord | null>(
    records.length > 0 ? records[0] : null
  );
  const [showFhirJsonModal, setShowFhirJsonModal] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);
  const [isAddingNote, setIsAddingNote] = useState(false);

  // New Note Form States
  const [noteTitle, setNoteTitle] = useState('Emergency Trauma Resuscitation & Admission');
  const [noteCategory, setNoteCategory] = useState('Critical Care & Resuscitation');
  const [clinicalNotes, setClinicalNotes] = useState(
    'Patient admitted in hypovolemic shock. Two 16G large-bore peripheral IV lines established. Cross-matched packed red blood cells requested. Resuscitation ongoing.'
  );

  const patientRecords = records.filter(r => r.patientId === patient.id);
  const filteredRecords = activeFilter === 'ALL'
    ? patientRecords
    : patientRecords.filter(r => r.resourceType === activeFilter);

  const handleCopyJson = (jsonObj: Record<string, unknown>) => {
    navigator.clipboard.writeText(JSON.stringify(jsonObj, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    const docName = attendingDoctor ? attendingDoctor.name : 'Dr. On-Duty Trauma Surgeon';
    const hospName = attendingDoctor ? attendingDoctor.hospital : 'Metro Apex Trauma & Emergency Center';
    const deptName = attendingDoctor ? attendingDoctor.department : 'Emergency Resuscitation Unit';

    const newRecord: FhirClinicalRecord = {
      id: `FHIR_ENC_${Date.now()}`,
      patientId: patient.id,
      hospitalId: 'HOSP_METRO_ER',
      hospitalName: hospName,
      resourceType: 'Encounter',
      date: new Date().toISOString().split('T')[0],
      doctorName: docName,
      department: deptName,
      title: noteTitle,
      summary: clinicalNotes.slice(0, 120) + '...',
      details: {
        category: noteCategory,
        clinicalNotes: clinicalNotes
      },
      fhirJson: {
        resourceType: 'Encounter',
        id: `enc-${Date.now()}`,
        status: 'in-progress',
        class: { system: 'http://terminology.hl7.org/CodeSystem/v3-ActCode', code: 'EMER', display: 'emergency' },
        period: { start: new Date().toISOString() },
        participant: [{ individual: { display: docName } }],
        reasonCode: [{ text: noteTitle }]
      }
    };

    onAddEncounterRecord(newRecord);
    setIsAddingNote(false);
    setSelectedRecord(newRecord);
  };

  return (
    <div className="space-y-6">
      {/* Patient Header Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src={patient.photoUrl}
            alt={patient.fullName}
            referrerPolicy="no-referrer"
            className="w-14 h-14 rounded-xl object-cover border border-slate-300 shrink-0"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900">{patient.fullName}</h1>
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-red-50 text-red-700 border border-red-200">
                {patient.emergencySummary.bloodGroup}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
              <span>DOB: {patient.dateOfBirth} ({patient.age}y)</span>
              <span>·</span>
              <span className="font-mono">ABHA: {patient.abhaAddress}</span>
              <span>·</span>
              <span className="font-mono">Aadhaar: {patient.maskedAadhaar}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setIsAddingNote(true)}
            className="px-3.5 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add ER Encounter Note</span>
          </button>
          <button
            onClick={onReturnToTriage}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition-colors"
          >
            Back to Triage
          </button>
        </div>
      </div>

      {/* Federated Architecture Topology Strip */}
      <div className="bg-slate-900 rounded-xl p-5 text-white shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-teal-400" />
            <h3 className="text-xs font-bold tracking-wider uppercase text-slate-200">
              ABDM Federated Node Topology & HIE Pointers
            </h3>
          </div>
          <span className="text-[11px] font-mono text-teal-400">
            Decentralized HL7 FHIR R4 Engine
          </span>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
          Records are <strong>not stored centrally in Aadhaar</strong>. Instead, the central ABDM Gateway maps the patient&apos;s virtual token to registered hospital pointers. When queried, records are streamed securely via encrypted HL7 FHIR APIs from each institution.
        </p>

        {/* Node Chips */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {hospitals.slice(0, 4).map((h) => {
            const hasRecords = patient.registeredHospitals.includes(h.id);
            return (
              <div
                key={h.id}
                className={`p-3 rounded-lg border text-xs transition-all ${
                  hasRecords
                    ? 'bg-slate-800/90 border-teal-500/50 text-white'
                    : 'bg-slate-800/40 border-slate-700 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold truncate text-slate-200">{h.name.split('(')[0]}</span>
                  <span className={`w-2 h-2 rounded-full ${hasRecords ? 'bg-emerald-400' : 'bg-slate-600'}`} />
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>{h.city}</span>
                  <span className={hasRecords ? 'text-teal-300 font-bold' : ''}>
                    {hasRecords ? 'Pointers Found' : '0 Pointers'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Records Layout: Record List on Left | Document Detail on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Filter Tabs & Record Items (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Filter Bar */}
          <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-sm">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
              {(['ALL', 'Procedure', 'DiagnosticReport', 'AllergyIntolerance', 'Encounter'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap transition-colors ${
                    activeFilter === filter
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {filter === 'ALL' ? 'All Records' : filter}
                </button>
              ))}
            </div>
          </div>

          {/* Records List */}
          <div className="space-y-3">
            {filteredRecords.length === 0 ? (
              <div className="bg-white rounded-xl border border-dashed border-slate-300 p-8 text-center text-xs text-slate-500">
                No clinical records matching filter &quot;{activeFilter}&quot;.
              </div>
            ) : (
              filteredRecords.map((record) => {
                const isSelected = selectedRecord?.id === record.id;
                return (
                  <div
                    key={record.id}
                    onClick={() => setSelectedRecord(record)}
                    className={`bg-white rounded-xl border p-4 shadow-sm cursor-pointer transition-all ${
                      isSelected
                        ? 'border-teal-600 ring-2 ring-teal-600/20 bg-teal-50/20'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 font-bold text-slate-700">
                        {record.resourceType}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500">{record.date}</span>
                    </div>

                    <h4 className="text-xs font-bold text-slate-900 leading-snug">{record.title}</h4>
                    <p className="text-[11px] text-slate-600 line-clamp-2 mt-1">{record.summary}</p>

                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                      <div className="flex items-center gap-1.5 truncate">
                        <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{record.hospitalName}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Full Clinical Document & FHIR JSON (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          {selectedRecord ? (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-5">
              
              {/* Document Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-200 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-bold text-teal-700 bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded">
                      HL7 FHIR {selectedRecord.resourceType}
                    </span>
                    <span className="text-xs font-mono text-slate-400">{selectedRecord.date}</span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">{selectedRecord.title}</h2>
                  <p className="text-xs text-slate-500">
                    {selectedRecord.hospitalName} · {selectedRecord.department}
                  </p>
                </div>

                <button
                  onClick={() => setShowFhirJsonModal(true)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 shrink-0"
                >
                  <Code className="w-3.5 h-3.5 text-slate-600" />
                  <span>Inspect FHIR JSON</span>
                </button>
              </div>

              {/* Attending Clinician Signature */}
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                <Stethoscope className="w-4 h-4 text-teal-600 shrink-0" />
                <div>
                  <span className="text-slate-500">Documenting Physician:</span>{' '}
                  <span className="font-bold text-slate-800">{selectedRecord.doctorName}</span>
                </div>
              </div>

              {/* Clinical Summary */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Clinical Summary & Assessment
                </h3>
                <p className="text-xs text-slate-800 bg-slate-50/70 p-3.5 rounded-lg border border-slate-200 leading-relaxed">
                  {selectedRecord.summary}
                </p>
              </div>

              {/* Lab Results Table if present */}
              {selectedRecord.details.labResults && selectedRecord.details.labResults.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Diagnostic Laboratory Panel
                  </h3>
                  <div className="border border-slate-200 rounded-lg overflow-hidden">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-100 text-slate-600 uppercase text-[10px] tracking-wider border-b border-slate-200">
                        <tr>
                          <th className="px-3 py-2 font-bold">Investigation Test</th>
                          <th className="px-3 py-2 font-bold text-right">Result</th>
                          <th className="px-3 py-2 font-bold">Reference Range</th>
                          <th className="px-3 py-2 font-bold text-center">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {selectedRecord.details.labResults.map((item, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/70">
                            <td className="px-3 py-2 font-medium text-slate-900">{item.test}</td>
                            <td className="px-3 py-2 font-mono font-bold text-right text-slate-900 tabular-nums">
                              {item.value} {item.unit}
                            </td>
                            <td className="px-3 py-2 font-mono text-slate-500 tabular-nums">{item.range} {item.unit}</td>
                            <td className="px-3 py-2 text-center">
                              {item.flag === 'HIGH' && (
                                <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-red-100 text-red-700">
                                  HIGH
                                </span>
                              )}
                              {item.flag === 'LOW' && (
                                <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-amber-100 text-amber-700">
                                  LOW
                                </span>
                              )}
                              {item.flag === 'NORMAL' && (
                                <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-emerald-50 text-emerald-700">
                                  NORMAL
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Detailed Findings & Clinical Notes */}
              {selectedRecord.details.findings && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Operative / Diagnostic Findings
                  </h3>
                  <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-800 leading-relaxed font-sans">
                    {selectedRecord.details.findings}
                  </div>
                </div>
              )}

              {selectedRecord.details.clinicalNotes && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Attending Physician Orders & Instructions
                  </h3>
                  <div className="p-3.5 bg-amber-50/60 rounded-lg border border-amber-200 text-xs text-amber-950 leading-relaxed">
                    {selectedRecord.details.clinicalNotes}
                  </div>
                </div>
              )}

              {/* Raw JSON Modal Preview */}
              {showFhirJsonModal && (
                <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
                  <div className="bg-slate-950 text-slate-200 rounded-xl max-w-2xl w-full p-5 shadow-2xl border border-slate-800 space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <div className="flex items-center gap-2">
                        <Code className="w-4 h-4 text-teal-400" />
                        <h3 className="text-sm font-bold text-white font-mono">
                          HL7 FHIR v4.0.1 Resource Document
                        </h3>
                      </div>
                      <button
                        onClick={() => setShowFhirJsonModal(false)}
                        className="text-slate-400 hover:text-white text-xs font-bold px-2 py-1"
                      >
                        ✕ Close
                      </button>
                    </div>

                    <pre className="font-mono text-xs bg-slate-900 p-4 rounded-lg overflow-auto max-h-96 text-teal-300">
                      {JSON.stringify(selectedRecord.fhirJson, null, 2)}
                    </pre>

                    <div className="flex items-center justify-between text-xs pt-2">
                      <span className="text-slate-500">Resource ID: {selectedRecord.id}</span>
                      <button
                        onClick={() => handleCopyJson(selectedRecord.fhirJson)}
                        className="px-3 py-1.5 bg-teal-600 hover:bg-teal-500 text-slate-950 font-bold rounded-lg transition-colors flex items-center gap-1.5"
                      >
                        {copiedJson ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedJson ? 'Copied' : 'Copy FHIR JSON'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500 text-xs">
              Select a clinical record from the left column to view comprehensive details.
            </div>
          )}

          {/* Add ER Encounter Form Modal */}
          {isAddingNote && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white rounded-xl max-w-xl w-full p-6 shadow-xl border border-slate-200 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <PlusCircle className="w-4 h-4 text-teal-600" />
                    <h3 className="text-sm font-bold text-slate-900">
                      Record Emergency Trauma Encounter
                    </h3>
                  </div>
                  <button
                    onClick={() => setIsAddingNote(false)}
                    className="text-slate-400 hover:text-slate-700 text-xs font-bold"
                  >
                    ✕ Close
                  </button>
                </div>

                <form onSubmit={handleSaveNote} className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Encounter Title
                    </label>
                    <input
                      type="text"
                      value={noteTitle}
                      onChange={(e) => setNoteTitle(e.target.value)}
                      className="w-full text-xs border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Category
                    </label>
                    <input
                      type="text"
                      value={noteCategory}
                      onChange={(e) => setNoteCategory(e.target.value)}
                      className="w-full text-xs border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Attending Clinical Trauma Resuscitation Notes
                    </label>
                    <textarea
                      rows={4}
                      value={clinicalNotes}
                      onChange={(e) => setClinicalNotes(e.target.value)}
                      className="w-full text-xs border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      required
                    />
                  </div>

                  <div className="pt-2 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsAddingNote(false)}
                      className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-lg shadow-sm"
                    >
                      Commit & Broadcast to ABDM Federated Ledger
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
