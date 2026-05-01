import React from 'react';
import { Activity, Calendar } from 'lucide-react';

export default function OverviewCard() {
  // Mock data
  const riskStage = 'Low'; // Low, Moderate, High
  const lastScanDate = 'Oct 15, 2026';

  const riskColors = {
    Low: 'bg-risk-low-bg text-risk-low-text',
    Moderate: 'bg-risk-mod-bg text-risk-mod-text',
    High: 'bg-risk-high-bg text-risk-high-text',
  };

  return (
    <div className="card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full -translate-y-1/2 translate-x-1/4 opacity-50 pointer-events-none"></div>

      <div className="flex items-start gap-5 relative z-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-100 text-primary-600 shrink-0">
          <Activity size={28} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-secondary-900">Welcome back, Alex!</h2>
          <p className="text-slate-500 mt-1">Here's your latest dermatological summary.</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 relative z-10">
        <div className="flex flex-col p-4 bg-secondary-50 rounded-xl border border-secondary-100 min-w-[140px]">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
            <Calendar size={14} /> Last Scan
          </span>
          <span className="text-lg font-semibold text-secondary-900">{lastScanDate}</span>
        </div>
        
        <div className="flex flex-col p-4 bg-secondary-50 rounded-xl border border-secondary-100 min-w-[140px]">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
            Overall Risk
          </span>
          <span className={`inline-flex items-center self-start px-3 py-1 rounded-full text-sm font-semibold ${riskColors[riskStage]}`}>
            {riskStage} Risk
          </span>
        </div>
      </div>
    </div>
  );
}
