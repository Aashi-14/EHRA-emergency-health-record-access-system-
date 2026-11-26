import React from 'react';
import { 
  ShieldCheck, 
  Activity, 
  Database, 
  CreditCard, 
  Lock, 
  FileText, 
  Bell, 
  UserCheck, 
  Stethoscope,
  BadgeCheck 
} from 'lucide-react';
import { AttendingDoctor } from '../types';

export type ActiveTab = 'triage' | 'federated' | 'cards' | 'security' | 'audit' | 'staff';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onSimulateUrgentTrauma: () => void;
  unreadAlertCount: number;
  onOpenNotifications: () => void;
  currentDoctor: AttendingDoctor | null;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onSimulateUrgentTrauma,
  unreadAlertCount,
  onOpenNotifications,
  currentDoctor
}) => {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 h-16">
          {/* Zone 1: Brand Wordmark (Single text element) */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-lg bg-teal-600 flex items-center justify-center text-white shadow-sm">
              <Activity className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap">
                EHRA <span className="text-teal-600">Health Access</span>
              </span>
              <span className="text-[11px] font-medium text-slate-500 tracking-wide uppercase">
                Emergency Health Record Access System
              </span>
            </div>
          </div>

          {/* Zone 2: Concise single-line navigation links */}
          <nav className="hidden lg:flex items-center gap-1">
            <button
              onClick={() => setActiveTab('triage')}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'triage'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>ER Triage Scanner</span>
            </button>

            <button
              onClick={() => setActiveTab('federated')}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'federated'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Database className="w-4 h-4" />
              <span>Federated EMR</span>
            </button>

            <button
              onClick={() => setActiveTab('staff')}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'staff'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Stethoscope className="w-4 h-4" />
              <span>Doctor / Staff Portal</span>
            </button>

            <button
              onClick={() => setActiveTab('cards')}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'cards'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>Aadhaar Studio</span>
            </button>

            <button
              onClick={() => setActiveTab('security')}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'security'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Lock className="w-4 h-4" />
              <span>DPDP Compliance</span>
            </button>

            <button
              onClick={() => setActiveTab('audit')}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'audit'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Audit Ledger</span>
            </button>
          </nav>

          {/* Zone 3: Active Doctor Credential Badge & Primary Action (No top download button) */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Logged In Doctor Profile Button */}
            <button
              onClick={() => setActiveTab('staff')}
              title="Click to view or switch active attending clinician"
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-xs transition-colors ${
                currentDoctor
                  ? 'bg-teal-50/70 border-teal-300 text-teal-950 hover:bg-teal-100/70'
                  : 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100'
              }`}
            >
              {currentDoctor ? (
                <>
                  <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold text-[10px] shrink-0">
                    Dr
                  </div>
                  <div className="text-left hidden sm:block">
                    <div className="flex items-center gap-1 font-bold leading-tight truncate max-w-[120px]">
                      <span>{currentDoctor.name.replace('Dr. ', '')}</span>
                      <BadgeCheck className="w-3 h-3 text-teal-600" />
                    </div>
                    <span className="text-[10px] text-teal-700 font-mono block leading-none">
                      {currentDoctor.medicalRegNo}
                    </span>
                  </div>
                </>
              ) : (
                <span className="font-bold">Staff Login Required</span>
              )}
            </button>

            <button
              onClick={onOpenNotifications}
              title="Emergency Notifications & SMS Alerts"
              className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <Bell className="w-4 h-4" />
              {unreadAlertCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[9px] font-bold text-white">
                  {unreadAlertCount}
                </span>
              )}
            </button>

            <button
              onClick={onSimulateUrgentTrauma}
              className="px-3.5 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 active:bg-red-800 rounded-lg transition-colors shadow-sm whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-white animate-ping" />
              <span>Trauma Code Red</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
