import React from 'react';

export default function RiskGuide() {
  return (
    <div className="min-h-screen bg-white p-4 font-sans text-slate-800">

      {/* Main Container */}
      <div className="wf-box max-w-7xl mx-auto min-h-[90vh] flex flex-col">
        
        {/* Top Header Row */}
        <header className="flex flex-col sm:flex-row items-center justify-between p-4 border-b border-slate-400">
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 border border-slate-400 rounded-sm"></div>
            <span className="text-2xl font-hand">SkinSnap</span>
          </div>

          <nav className="flex items-center gap-4 text-xs font-hand mt-4 sm:mt-0">
            <span className="hover:underline cursor-pointer">Patient Dashboard</span>
            <span className="hover:underline cursor-pointer">Assessments</span>
            <span className="hover:underline cursor-pointer font-medium">Risk Guide</span>
          </nav>

          <button className="wf-box px-6 py-2 font-hand mt-4 sm:mt-0 hover:bg-slate-50 transition-colors">
            Print Guide
          </button>
        </header>

        {/* Content Area */}
        <main className="p-6 lg:p-10 flex-1 flex flex-col">
          
          <button className="text-sm font-hand mb-6 hover:underline inline-block w-max">
            &larr; Back to Assessment
          </button>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6">
            <div>
              <h1 className="text-4xl font-hand mb-4">Risk Classification Guide</h1>
              <p className="font-hand text-sm text-slate-600 max-w-3xl">
                This clinical decision support framework outlines how the SkinSnap AI stratifies skin lesions based on malignancy risk and recommended clinical pathways.
              </p>
            </div>
            <span className="text-xs tracking-widest text-slate-400 mt-4 sm:mt-0 uppercase">
              System Version 1.0.0
            </span>
          </div>

          {/* Three Risk Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            
            {/* Level 3: High Risk */}
            <section className="wf-box p-6 border-red-500 flex flex-col min-h-[450px]">
              <div className="text-red-500 font-medium text-xs tracking-wider mb-2">LEVEL 3</div>
              <h2 className="text-3xl font-hand text-red-500 mb-6">High Risk</h2>
              
              <div className="font-hand text-xs text-slate-500 mb-2 uppercase tracking-wide">Common Diagnoses</div>
              <ul className="font-hand text-sm space-y-2 mb-6">
                <li>MEL (Melanoma)</li>
                <li>BCC (Basal Cell Carcinoma)</li>
                <li>SCC (Squamous Cell)</li>
              </ul>
              
              <p className="font-hand text-xs mb-8">
                Malignant neoplasms requiring surgical intervention or urgent oncology referral. These lesions exhibit significant cytological atypia and potential for local invasion or metastasis.
              </p>

              <div className="wf-box border-red-300 p-4 mt-auto">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-4 border border-red-300 rounded-sm"></div>
                  <span className="font-hand text-sm">Action Required</span>
                </div>
                <ol className="font-hand text-xs space-y-3 list-decimal list-inside">
                  <li>Immediate biopsy (Excisional preferred)</li>
                  <li>Urgent Specialist Referral (&lt;2 weeks)</li>
                  <li>Patient notification of urgency level</li>
                </ol>
              </div>
            </section>

            {/* Level 2: Medium Risk */}
            <section className="wf-box p-6 border-yellow-500 flex flex-col min-h-[450px]">
              <div className="text-yellow-600 font-medium text-xs tracking-wider mb-2">LEVEL 2</div>
              <h2 className="text-3xl font-hand text-yellow-600 mb-6">Medium Risk</h2>
              
              <div className="font-hand text-xs text-slate-500 mb-2 uppercase tracking-wide">Common Diagnoses</div>
              <ul className="font-hand text-sm space-y-2 mb-6">
                <li>AK/IEC (Actinic Keratosis)</li>
                <li>BKL (Benign Keratosis)</li>
              </ul>
              
              <p className="font-hand text-xs mb-8">
                Pre-cancerous or highly suspicious lesions that require monitoring or localized treatment. While not immediately life-threatening, they have transformative potential.
              </p>

              <div className="wf-box border-yellow-400 p-4 mt-auto">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-4 border border-yellow-400 rounded-sm"></div>
                  <span className="font-hand text-sm">Action Required</span>
                </div>
                <ol className="font-hand text-xs space-y-3 list-decimal list-inside">
                  <li>Clinical follow-up in 3-6 months</li>
                  <li>Urgent Specialist Referral (&lt;2 weeks)</li>
                  <li>Dermoscopic mapping for baseline</li>
                </ol>
              </div>
            </section>

            {/* Level 1: Low Risk */}
            <section className="wf-box p-6 border-green-500 flex flex-col min-h-[450px]">
              <div className="text-green-600 font-medium text-xs tracking-wider mb-2">LEVEL 1</div>
              <h2 className="text-3xl font-hand text-green-600 mb-6 uppercase">Low Risk</h2>
              
              <div className="font-hand text-xs text-slate-500 mb-2 uppercase tracking-wide">Common Diagnoses</div>
              <ul className="font-hand text-sm space-y-2 mb-6">
                <li>NV (Melanocytic Nevus)</li>
                <li>VASC (Vascular)</li>
                <li>DF (Dermatofibroma)</li>
              </ul>
              
              <p className="font-hand text-xs mb-8">
                Benign skin formations with no immediate threat to health. These lesions are stable and do not show clinical features suggestive of malignancy.
              </p>

              <div className="wf-box border-green-400 p-4 mt-auto">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-4 border border-green-400 rounded-sm"></div>
                  <span className="font-hand text-sm">Action Required</span>
                </div>
                <ol className="font-hand text-xs space-y-3 list-decimal list-inside">
                  <li>Routine observation; yearly check-up</li>
                  <li>No immediate intervention required</li>
                  <li>Patient education on ABCDE changes</li>
                </ol>
              </div>
            </section>

          </div>

          {/* Bottom Infographics Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-auto">
            
            {/* Left Box */}
            <section className="wf-box p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-hand text-lg mb-4">Understanding the AI Confidence Score</h3>
                <p className="font-hand text-xs text-slate-600 mb-8 leading-relaxed">
                  The classification provided above is based on the highest probability category detected by the SkinSnap engine. A "Risk Level" is assigned based on the severity of the most likely diagnosis. Clinicians should always correlate AI results with physical examination and patient history.
                </p>
                <div className="text-xs text-slate-500 uppercase tracking-widest mb-2 font-hand">Analysis Precision</div>
                <div className="font-hand text-5xl mb-2">98.4%</div>
                <div className="font-hand text-xs text-slate-600">Based on clinical validation set v4</div>
              </div>
            </section>

            {/* Right Box (Accordions) */}
            <section className="wf-box p-6">
              <h3 className="font-hand text-sm mb-6">Differential Diagnosis Support</h3>
              
              <div className="space-y-4">
                <div className="wf-box p-3 flex items-center justify-between cursor-pointer hover:bg-slate-50">
                  <span className="font-hand text-sm">How are "BKL" lesions categorized?</span>
                  <div className="wf-box px-2 py-0.5 text-xs">v</div>
                </div>
                
                <div className="wf-box p-3 flex items-center justify-between cursor-pointer hover:bg-slate-50">
                  <span className="font-hand text-sm">Action for "Unknown" or low-confidence results?</span>
                  <div className="wf-box px-2 py-0.5 text-xs">v</div>
                </div>
              </div>
            </section>

          </div>

        </main>

      </div>
    
    </div>
  );
}
