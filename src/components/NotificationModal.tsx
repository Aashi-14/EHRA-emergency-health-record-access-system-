import React from 'react';
import { Bell, X, Send, ShieldAlert, CheckCircle2, PhoneCall } from 'lucide-react';

export interface AlertNotification {
  id: string;
  timestamp: string;
  recipientName: string;
  recipientPhone: string;
  patientName: string;
  message: string;
  deliveryStatus: 'DELIVERED' | 'DISPATCHING';
}

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: AlertNotification[];
  onClearNotifications: () => void;
}

export const NotificationModal: React.FC<NotificationModalProps> = ({
  isOpen,
  onClose,
  notifications,
  onClearNotifications
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-600">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Next-of-Kin Emergency SMS Gateway</h3>
              <p className="text-[11px] text-slate-500">Telecom Regulatory Authority of India (TRAI) DLT Verified</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 max-h-96 overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              No emergency SMS dispatches in current session. Click &quot;Notify Kin&quot; on the triage panel to test.
            </div>
          ) : (
            notifications.map((notif) => (
              <div
                key={notif.id}
                className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <Send className="w-3.5 h-3.5 text-teal-600" />
                    <span>To: {notif.recipientName} ({notif.recipientPhone})</span>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500">{notif.timestamp}</span>
                </div>

                <div className="bg-white p-3 rounded-lg border border-slate-200 font-mono text-[11px] text-slate-800 leading-relaxed shadow-2xs">
                  {notif.message}
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">SMS Gateway: SMS-GOV-ABDM</span>
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Delivered via National SMS Hub</span>
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={onClearNotifications}
            className="text-xs text-slate-500 hover:text-slate-800"
          >
            Clear History
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
