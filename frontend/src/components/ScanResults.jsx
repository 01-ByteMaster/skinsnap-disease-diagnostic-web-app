import React from 'react';
import { AlertTriangle, CheckCircle, Info, RefreshCw, FileText } from 'lucide-react';

export default function ScanResults({ imageSrc, result, onReset }) {
  const isHighRisk = result.risk === 'High';
  const isModerateRisk = result.risk === 'Moderate';
  
  const riskColor = isHighRisk 
    ? 'text-risk-high-text bg-risk-high-bg border-red-200' 
    : isModerateRisk 
      ? 'text-risk-mod-text bg-risk-mod-bg border-yellow-200' 
      : 'text-risk-low-text bg-risk-low-bg border-green-200';

  const progressColor = isHighRisk ? 'bg-red-500' : isModerateRisk ? 'bg-yellow-500' : 'bg-green-500';

  return (
    <div className="card w-full overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header Banner */}
      <div className={`px-6 py-4 flex items-center gap-3 border-b ${riskColor}`}>
        {isHighRisk ? <AlertTriangle size={24} /> : <CheckCircle size={24} />}
        <div>
          <h2 className="text-lg font-bold">Analysis Complete</h2>
          <p className="text-sm opacity-90">Review the AI-generated preliminary results below.</p>
        </div>
      </div>

      <div className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* Left Column: Image & Confidence */}
        <div className="space-y-6">
          <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm aspect-square bg-slate-100 relative">
            <img src={imageSrc} alt="Scanned Lesion" className="w-full h-full object-cover" />
            
            {/* Overlay badge */}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-bold text-secondary-900 shadow-sm flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${progressColor}`}></span>
              {result.risk} Risk
            </div>
          </div>

          <div className="bg-secondary-50 p-5 rounded-xl border border-secondary-100">
            <div className="flex justify-between items-end mb-2">
              <span className="text-sm font-semibold text-secondary-900 uppercase tracking-wide">AI Confidence</span>
              <span className="text-2xl font-bold text-primary-600">{result.confidence}%</span>
            </div>
            {/* Progress Bar */}
            <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ease-out ${progressColor}`} 
                style={{ width: `${result.confidence}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Right Column: Details & Actions */}
        <div className="flex flex-col">
          <div className="mb-8">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1 block">Predicted Diagnosis</span>
            <h3 className="text-3xl font-bold text-secondary-900 leading-tight mb-4 tracking-tight">{result.condition}</h3>
            
            <p className="text-slate-600 leading-relaxed mb-6">
              Based on the morphological analysis of the provided image, the model indicates characteristics consistent with a <strong>{result.condition}</strong>.
            </p>

            <div className="flex items-start gap-3 p-4 bg-blue-50 text-blue-800 rounded-xl border border-blue-100 text-sm">
              <Info size={20} className="shrink-0 mt-0.5" />
              <p>
                <strong>Next Steps:</strong> This is a preliminary assessment tool and does not substitute professional medical advice. Please consult a licensed dermatologist.
              </p>
            </div>
          </div>

          <div className="mt-auto space-y-3">
            <button className="w-full btn-primary py-3 flex items-center justify-center gap-2 text-lg shadow-sm">
              <FileText size={20} /> Generate Clinical Report
            </button>
            <button 
              onClick={onReset}
              className="w-full btn-secondary py-3 flex items-center justify-center gap-2 text-lg"
            >
              <RefreshCw size={20} /> Scan Another Image
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
