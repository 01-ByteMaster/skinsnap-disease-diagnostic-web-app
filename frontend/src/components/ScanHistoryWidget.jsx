import React from 'react';
import { ChevronRight, Clock, AlertCircle } from 'lucide-react';

export default function ScanHistoryWidget() {
  // Mock data
  const scans = [
    {
      id: 1,
      date: 'Oct 15, 2026',
      type: 'Mole (Forearm)',
      result: 'Benign Nevus',
      risk: 'Low',
      confidence: 98,
      thumbnail: 'https://images.unsplash.com/photo-1612865547334-09cb8cb45ffd?auto=format&fit=crop&q=80&w=150&h=150',
    },
    {
      id: 2,
      date: 'Aug 22, 2026',
      type: 'Lesion (Back)',
      result: 'Actinic Keratosis',
      risk: 'Moderate',
      confidence: 85,
      thumbnail: 'https://images.unsplash.com/photo-1599839619722-39751411ea63?auto=format&fit=crop&q=80&w=150&h=150',
    },
    {
      id: 3,
      date: 'Mar 10, 2026',
      type: 'Spot (Face)',
      result: 'Melanoma (Suspicious)',
      risk: 'High',
      confidence: 92,
      thumbnail: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=150&h=150',
    },
  ];

  const riskColors = {
    Low: 'bg-risk-low-bg text-risk-low-text',
    Moderate: 'bg-risk-mod-bg text-risk-mod-text',
    High: 'bg-risk-high-bg text-risk-high-text',
  };

  return (
    <div className="card w-full">
      <div className="p-6 border-b border-secondary-100 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-secondary-900">Recent Scans</h3>
          <p className="text-sm text-slate-500">Your historical analysis records.</p>
        </div>
        <button className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center gap-1 transition-colors">
          View All <ChevronRight size={16} />
        </button>
      </div>

      <div className="divide-y divide-secondary-100">
        {scans.map((scan) => (
          <div key={scan.id} className="p-4 sm:p-6 hover:bg-secondary-50 transition-colors flex flex-col sm:flex-row sm:items-center gap-4 cursor-pointer group">
            {/* Thumbnail */}
            <div className="h-16 w-16 rounded-lg bg-slate-200 overflow-hidden shrink-0 border border-slate-200">
              <img src={scan.thumbnail} alt={scan.type} className="h-full w-full object-cover opacity-80 mix-blend-multiply" />
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold text-secondary-900">{scan.type}</h4>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Clock size={12} /> {scan.date}
                </span>
              </div>
              <p className="text-sm text-slate-600 font-medium">
                AI Prediction: <span className="text-secondary-900">{scan.result}</span> ({scan.confidence}%)
              </p>
            </div>

            {/* Status */}
            <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 mt-2 sm:mt-0">
              <div className={`px-2.5 py-1 rounded-md text-xs font-bold leading-none flex items-center gap-1.5 ${riskColors[scan.risk]}`}>
                {scan.risk === 'High' && <AlertCircle size={12} strokeWidth={3} />}
                {scan.risk} Risk
              </div>
              <ChevronRight size={20} className="text-slate-300 group-hover:text-primary-500 transition-colors" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
