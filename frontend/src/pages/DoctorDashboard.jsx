import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { 
  LayoutDashboard, 
  Users, 
  ActivitySquare, 
  Settings, 
  BarChart2,
  Search,
  Bell,
  CheckCircle2,
  AlertCircle,
  Clock,
  ChevronDown,
  ArrowRight,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

export default function DoctorDashboard() {
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadScans() {
      try {
        const data = await api.getAllScans();
        setScans(data);
      } catch (err) {
        console.error("Failed to fetch scans", err);
      } finally {
        setLoading(false);
      }
    }
    loadScans();
  }, []);

  const pendingCount = scans.filter(s => s.status !== "Completed").length;
  const reviewedCount = scans.filter(s => s.status === "Completed").length;

  return (
    <div className="min-h-screen flex bg-[#f8fafc] text-slate-800 font-sans">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0 min-h-screen">
        
        {/* Branding */}
        <div className="p-6">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center text-white">
               {/* Icon placeholder (medical shield) */}
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                 <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
               </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">SkinSnap</span>
          </div>
          <span className="text-[10px] font-bold tracking-widest text-slate-400 ml-11 uppercase block">MEDICAL PORTAL</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <Link to="/doctor" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-orange-50 text-orange-600 font-bold text-sm transition-colors">
            <LayoutDashboard size={20} className="text-orange-500" />
            Dashboard
          </Link>
          <Link to="/doctor" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50 font-medium text-sm transition-colors">
            <Users size={20} />
            Patients
          </Link>
          <Link to="/doctor" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50 font-medium text-sm transition-colors">
            <ActivitySquare size={20} />
            Triage Queue
          </Link>
          <Link to="/doctor" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50 font-medium text-sm transition-colors">
            <BarChart2 size={20} />
            Analytics
          </Link>
          <Link to="/doctor" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50 font-medium text-sm transition-colors mt-4">
            <Settings size={20} />
            Settings
          </Link>
        </nav>

        {/* Doctor Status Box */}
        <div className="p-4 mt-auto mb-4">
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <span className="font-bold text-slate-900 text-sm">Doctor Status</span>
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">Available for Triage</span>
              {/* Toggle Switch */}
              <div className="w-10 h-6 bg-orange-500 rounded-full flex items-center px-1 cursor-pointer">
                <div className="w-4 h-4 bg-white rounded-full translate-x-4 transition-transform shadow-sm"></div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-8 flex-1">
            <h1 className="text-xl font-bold text-slate-900">Dashboard Overview</h1>
            <div className="relative max-w-md w-full hidden md:block">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search size={16} />
              </div>
              <input 
                type="text" 
                placeholder="Search patient ID or case..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-colors"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <button className="text-slate-400 hover:text-slate-600 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-orange-500 ring-2 ring-white"></span>
            </button>
            
            <div className="h-8 w-px bg-slate-200"></div>
            
            <div className="flex items-center gap-3 cursor-pointer">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold text-slate-900">Dr. Julian Smith</div>
                <div className="text-xs text-slate-500">Dermatologist</div>
              </div>
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-slate-100 shadow-sm">
                <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop" alt="Dr. Julian Smith" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-[1400px] mx-auto space-y-6">

            {/* Stat Cards Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
                  <CheckCircle2 size={28} />
                </div>
                <div>
                  <div className="text-sm text-slate-500 font-medium mb-1">Reviewed Today</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-slate-900">{reviewedCount}</span>
                    <span className="text-xs font-bold text-green-500 bg-green-50 px-1.5 py-0.5 rounded">+12%</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center shrink-0">
                  <AlertCircle size={28} />
                </div>
                <div>
                  <div className="text-sm text-slate-500 font-medium mb-1">Pending Urgent</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-slate-900">{pendingCount}</span>
                    <span className="text-xs font-medium text-slate-400">Stable</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center shrink-0">
                  <Clock size={28} />
                </div>
                <div>
                  <div className="text-sm text-slate-500 font-medium mb-1">Avg. Diagnosis Time</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-slate-900">8m 12s</span>
                    <span className="text-xs font-bold text-green-500 bg-green-50 px-1.5 py-0.5 rounded">-45s</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Priority Triage Queue Block */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Priority Triage Queue</h2>
                  <p className="text-sm text-slate-500">Managing {scans.length} records pending medical review</p>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Search size={14} />
                    </div>
                    <input 
                      type="text" 
                      placeholder="Patient ID..." 
                      className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-colors w-40"
                    />
                  </div>
                  
                  <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-100 transition-colors font-medium">
                    All Risks <ChevronDown size={14} />
                  </button>
                  
                  <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-100 transition-colors font-medium">
                    Wait Time (Longest) <ChevronDown size={14} />
                  </button>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[900px]">
                  <thead>
                    <tr className="bg-slate-50/50 border-b border-slate-100 text-[10px] uppercase tracking-widest text-slate-400 font-bold">
                      <th className="px-6 py-4 font-bold">PRIORITY</th>
                      <th className="px-6 py-4 font-bold">PATIENT ID & INFORMATION</th>
                      <th className="px-6 py-4 font-bold">WAIT TIME</th>
                      <th className="px-6 py-4 font-bold">AI CONFIDENCE & SUGGESTION</th>
                      <th className="px-6 py-4 font-bold text-right gap-0 text-transparent">ACTION</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {loading ? (
                      <tr><td colSpan="5" className="px-6 py-4 text-center text-slate-500">Loading patient triage queue...</td></tr>
                    ) : scans.length === 0 ? (
                      <tr><td colSpan="5" className="px-6 py-4 text-center text-slate-500">No pending scans in triage queue.</td></tr>
                    ) : (
                      scans.map((scan) => {
                         const riskLevel = scan?.ai_result?.risk_level || "Unknown";
                         const confidence = scan?.ai_result?.confidence ? Math.round(scan.ai_result.confidence * 100) : 0;
                         const diagnosis = scan?.ai_result?.diagnosis || "Processing...";
                         
                         let riskStyle = { bg: "bg-slate-100", text: "text-slate-600", bar: "bg-slate-500", dot: "bg-slate-400" };
                         if (riskLevel === "High Risk") riskStyle = { bg: "bg-red-100", text: "text-red-600", bar: "bg-red-500", dot: "bg-red-400" };
                         if (riskLevel === "Moderate Risk") riskStyle = { bg: "bg-orange-100", text: "text-orange-600", bar: "bg-orange-500", dot: "bg-orange-400" };
                         if (riskLevel === "Low Risk") riskStyle = { bg: "bg-green-100", text: "text-green-600", bar: "bg-green-500", dot: "bg-green-400" };
                         
                         const waitTime = Math.floor(Math.random() * 60) + " min"; // Simulated wait time
                         
                         return (
                            <tr key={scan.id} className="hover:bg-slate-50/50 transition-colors group">
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold uppercase ${riskStyle.bg} ${riskStyle.text}`}>
                                  {riskLevel}
                                </span>
                              </td>
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-4">
                                  <img src={scan.image_url || "https://images.unsplash.com/photo-1579154204601-01588f351e67"} alt="Lesion" className="w-10 h-10 rounded-lg object-cover shadow-sm border border-slate-200" />
                                  <div>
                                    <div className="font-bold text-slate-900">#{scan.id.substring(0,8).toUpperCase()}</div>
                                    <div className="text-xs text-slate-500">Scan Area</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-2 font-bold text-slate-900">
                                  {riskLevel === "High Risk" && <span className={`w-2 h-2 rounded-full ${riskStyle.dot}`}></span>}
                                  {waitTime}
                                </div>
                              </td>
                              <td className="px-6 py-4 w-64">
                                <div className={`mb-1 text-xs font-bold ${riskStyle.text}`}>{confidence}% {diagnosis}</div>
                                <div className="w-full bg-slate-100 rounded-full h-1.5">
                                  <div className={`${riskStyle.bar} h-1.5 rounded-full`} style={{ width: `${confidence}%` }}></div>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-right">
                                <Link to="/analysis" state={{ scanData: { scan, analysis: scan.ai_result, imageSrc: scan.image_url } }} className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors inline-flex items-center gap-2">
                                  Review <ArrowRight size={14} />
                                </Link>
                              </td>
                            </tr>
                         );
                      })
                    )}
                  </tbody>
                </table>
              </div>
              
              {/* Pagination */}
              <div className="p-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">Showing <strong className="text-slate-900">1-{scans.length}</strong> of <strong className="text-slate-900">{scans.length}</strong> patients</span>
                <div className="flex items-center gap-1">
                  <button className="w-8 h-8 rounded-lg flex items-center justify-center border border-slate-200 text-slate-400 hover:bg-slate-50"><ChevronLeft size={16} /></button>
                  <button className="w-8 h-8 rounded-lg flex items-center justify-center bg-orange-600 text-white font-bold text-xs">1</button>
                  <button className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs text-slate-600 hover:bg-slate-50">2</button>
                  <button className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs text-slate-600 hover:bg-slate-50">3</button>
                  <span className="w-8 h-8 flex items-center justify-center text-slate-400">...</span>
                  <button className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs text-slate-600 hover:bg-slate-50">50</button>
                  <button className="w-8 h-8 rounded-lg flex items-center justify-center border border-slate-200 text-slate-600 hover:bg-slate-50"><ChevronRight size={16} /></button>
                </div>
              </div>
            </div>

            {/* Recent Activities Block */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-12">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">Recent Activities</h2>
                <a href="#" className="text-sm font-bold text-orange-600 hover:text-orange-700">View All History</a>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/50 border-b border-slate-100 text-[10px] uppercase tracking-widest text-slate-400 font-bold">
                      <th className="px-6 py-4">CASE ID</th>
                      <th className="px-6 py-4">PATIENT</th>
                      <th className="px-6 py-4">CATEGORY</th>
                      <th className="px-6 py-4">STATUS</th>
                      <th className="px-6 py-4">TIME</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-bold text-slate-900 text-sm">#PX-8812</td>
                      <td className="px-6 py-4 text-slate-600 text-sm">Emma Thompson</td>
                      <td className="px-6 py-4 text-slate-600 text-sm">Dermatitis</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex px-2 py-1 rounded bg-green-100 text-green-700 text-[10px] font-bold uppercase">Completed</span>
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-sm">14:20 PM</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-bold text-slate-900 text-sm">#PX-9021</td>
                      <td className="px-6 py-4 text-slate-600 text-sm">Robert Chen</td>
                      <td className="px-6 py-4 text-slate-600 text-sm">Melanoma Suspect</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex px-2 py-1 rounded bg-orange-100 text-orange-700 text-[10px] font-bold uppercase">In Progress</span>
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-sm">14:05 PM</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>

      </main>

    </div>
  );
}
