import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import { 
  LayoutDashboard, 
  FileText,
  Clock, 
  Settings, 
  Bell,
  Share2,
  Download
} from 'lucide-react';

export default function AnalysisResult() {
  const location = useLocation();
  const state = location.state || {};
  const scanObj = state.scanData?.scan || state.scan;
  const analysisObj = state.scanData?.analysis || state.scan?.ai_result;
  const imageObj = state.scanData?.imageSrc || state.scan?.image_url;
  const patientDetails = state.scanData?.patientDetails || state.scan?.patient_details || {};
  
  const [isDownloading, setIsDownloading] = useState(false);
  
  const handleDownloadReport = async () => {
    if (!scanObj?.id) {
        toast.error("Scan ID is missing");
        return;
    }
    try {
        setIsDownloading(true);
        toast.loading("Generating formal report...", { id: "pdf-toast" });
        const blob = await api.downloadReport(scanObj.id);
        const url = window.URL.createObjectURL(new Blob([blob]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `SkinSnap_Report_${scanObj.id.toString().substring(0, 8)}.pdf`);
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
        toast.success("Report downloaded!", { id: "pdf-toast" });
    } catch (error) {
        console.error("Failed to download PDF report", error);
        toast.error("Failed to download PDF report", { id: "pdf-toast" });
    } finally {
        setIsDownloading(false);
    }
  };
  
  const diagnosis = analysisObj?.diagnosis ? analysisObj.diagnosis.replace('_', ' ') : "Pending Analysis";
  const confidence = analysisObj?.confidence 
    ? Math.round(analysisObj.confidence * 100) 
    : 0;
  const riskLevel = analysisObj?.risk_level || "Unknown Risk";
  const imageSrc = imageObj || "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=800";
  const dateStr = scanObj?.timestamp 
    ? new Date(scanObj.timestamp).toLocaleDateString() 
    : "Date not available";

  return (
    <div className="min-h-screen flex bg-brand-secondary/40 text-slate-800">
      
      {/* Sidebar (Same structure as Dashboard) */}
      <aside className="w-64 bg-white border-r border-slate-100 flex flex-col shrink-0 hidden md:flex">
        <div className="p-6 pb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-md bg-brand-primary flex items-center justify-center text-white font-bold text-sm">S</div>
            <span className="text-xl font-bold tracking-tight text-brand-primary">SkinSnap</span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          <Link to="/patient" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition-colors">
            <LayoutDashboard size={18} />
            Dashboard
          </Link>
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-brand-primary/10 text-brand-primary font-medium text-sm transition-colors cursor-pointer">
            <FileText size={18} />
            Analysis Results
          </div>
          <Link to="/patient" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition-colors">
            <Clock size={18} />
            History
          </Link>
          <Link to="/patient" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 font-medium text-sm transition-colors">
            <Settings size={18} />
            Settings
          </Link>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Top Header Row (Mobile/Desktop Shared) */}
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-6 lg:px-10 shrink-0">
          <div className="flex items-center gap-3 md:hidden">
            <div className="w-8 h-8 rounded-md bg-brand-primary flex items-center justify-center text-white font-bold text-sm">S</div>
            <span className="text-xl font-bold tracking-tight text-brand-primary">SkinSnap</span>
          </div>
          <div className="hidden md:block"></div> {/* Spacer for desktop */}
          
          <div className="flex items-center gap-6">
            <button className="text-slate-400 hover:text-slate-600 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden shadow-sm border border-slate-300">
               <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop" alt="User Avatar" />
            </div>
          </div>
        </header>

        {/* Scrollable Workspace */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-10">
          <div className="max-w-5xl mx-auto space-y-6">

            {/* Analysis Complete Banner */}
            <div className="bg-[#e0efff] border border-[#b8daff] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h1 className="text-2xl font-bold text-[#004085] mb-1">Analysis Complete</h1>
                <p className="text-[#004085]/70 text-sm">Scan performed on {dateStr}</p>
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button 
                  onClick={handleDownloadReport}
                  disabled={isDownloading}
                  className="flex-1 sm:flex-none btn-primary gap-2 !bg-[#214b8a] hover:!bg-[#153463] disabled:opacity-50">
                  <Download size={18} />
                  {isDownloading ? "DOWNLOADING..." : "PDF REPORT"}
                </button>
                <button className="flex-1 sm:flex-none btn-cta gap-2 !bg-[#f87171] hover:!bg-[#ef4444]">
                  <Share2 size={18} />
                  Share Results
                </button>
              </div>
            </div>

            {/* Patient Details Block */}
            <div className="dash-card p-6 grid grid-cols-2 md:grid-cols-4 gap-6 hover:bg-slate-50/50 transition-colors">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">PATIENT NAME</span>
                <span className="text-sm font-semibold text-slate-900">{patientDetails.name || 'Unknown Patient'}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">DATE OF BIRTH</span>
                <span className="text-sm font-semibold text-slate-900">{patientDetails.dob || 'Unknown'}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">AGE</span>
                <span className="text-sm font-semibold text-slate-900">{patientDetails.age || 'Unknown'}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">REFERRING PHYSICIAN</span>
                <span className="text-sm font-semibold text-slate-900">{patientDetails.referring_physician || 'Self-Referred'}</span>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              
              {/* Left Column: Image Card */}
              <div className="dash-card p-6 flex flex-col justify-between h-full min-h-[500px]">
                <div className="flex-1 w-full rounded-xl overflow-hidden mb-6 bg-slate-100 flex items-center justify-center border border-slate-200">
                  <img src={imageSrc} alt="Analyzed Scanned Area" className="w-full h-full object-cover" />
                </div>
                <div className="w-full py-4 text-center border border-slate-200 bg-slate-50 text-slate-900 font-bold rounded-xl text-lg capitalize">
                  {diagnosis}
                </div>
              </div>

              {/* Right Column: Two Stacked Cards */}
              <div className="space-y-6 flex flex-col h-[500px]">
                
                {/* Confidence Score Card */}
                <div className="dash-card p-8 min-h-[220px]">
                  <h3 className="text-lg font-bold text-slate-900 mb-6">Confidence Score</h3>
                  
                  <div className="flex items-center gap-8">
                    {/* SVG Circular Progress Ring */}
                    <div className="relative w-32 h-32 flex items-center justify-center shrink-0">
                      <svg className="w-full h-full -rotate-90">
                        <circle cx="64" cy="64" r="56" className="stroke-slate-100" strokeWidth="12" fill="none" />
                        {/* 94% of circumference (2 * pi * 56 = ~351) */}
                        <circle cx="64" cy="64" r="56" className="stroke-[#214b8a]" strokeWidth="12" fill="none" strokeDasharray="351" strokeDashoffset={351 * (1 - confidence / 100)} strokeLinecap="round" />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-3xl font-extrabold text-[#214b8a]">{confidence}%</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-start gap-3">
                      <div className={`px-4 py-1.5 rounded-full border text-sm font-bold ${
                        riskLevel === 'High Risk' ? 'border-red-200 text-red-600 bg-red-50' : 
                        riskLevel === 'Moderate Risk' ? 'border-yellow-200 text-yellow-600 bg-yellow-50' : 
                        'border-green-200 text-green-600 bg-green-50'
                      }`}>
                        {riskLevel}
                      </div>
                      <div className="text-sm font-medium text-slate-500">
                        Diagnosis: <span className="font-bold text-slate-900 ml-1 capitalize">{diagnosis}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Clinical Observation Card */}
                <div className="dash-card p-8 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-slate-900">Clinical Observation</h3>
                    <div className="px-3 py-1 bg-slate-100 border border-slate-200 rounded-full text-xs font-medium text-slate-600">
                      English
                    </div>
                  </div>
                  
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    The lesion displays asymmetrical borders and variegated pigmentation ranging from dark brown to black. Clinical assessment indicates a high probability of malignancy based on visual features and AI pattern recognition.
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-8">
                    Immediate consultation with a dermatologist is recommended for biopsy and further histopathological examination. Do not ignore these findings.
                  </p>

                  <div className="mt-auto flex items-center gap-4 w-full">
                    <button 
                      onClick={handleDownloadReport}
                      disabled={isDownloading}
                      className="flex-1 btn-primary text-sm !bg-[#214b8a] hover:!bg-[#153463] py-3 disabled:opacity-50">
                      {isDownloading ? "Downloading..." : "Download PDF Report"}
                    </button>
                    <button className="flex-1 btn-outline text-sm border-[#214b8a] text-[#214b8a] py-3">
                      Share with Doctor
                    </button>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

      </main>

    </div>
  );
}
