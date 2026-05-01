import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Activity, FileText, CheckCircle2 } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">

      {/* Navigation */}
      <nav className="flex items-center px-6 py-6 lg:px-24 space-x-8">
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-8 h-8 rounded-md bg-brand-primary flex items-center justify-center text-white font-bold">S</div>
          <span className="text-2xl font-bold tracking-tight text-slate-900">SkinSnap</span>
        </div>

        <div className="hidden md:flex flex-1 items-center justify-center gap-8 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-brand-primary transition-colors">Home</a>
          <a href="#" className="hover:text-brand-primary transition-colors">About</a>
          <a href="#" className="hover:text-brand-primary transition-colors">Services</a>
        </div>

        <div className="flex items-center gap-6 shrink-0 ml-auto leading-none">
          <Link to="/login" className="text-sm font-semibold text-slate-700 hover:text-brand-primary">Log in</Link>
          <Link to="/login" className="btn-cta text-sm hidden sm:flex">Get Started</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 lg:px-24 py-16 lg:py-24 bg-gradient-to-b from-orange-50/50 to-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <div className="max-w-2xl z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100/80 text-orange-700 text-xs font-bold leading-none mb-6">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
              AI-POWERED DERMATOLOGY
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-6">
              Early Detection <br /><span className="text-brand-accent">Saves Lives</span>
            </h1>
            <p className="text-lg lg:text-xl text-slate-600 mb-10 max-w-lg leading-relaxed">
              SkinSnap uses advanced clinical-grade AI to provide instant, accurate skin disease detection from the comfort of your home.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link to="/login" className="btn-cta text-lg w-full sm:w-auto px-8 py-4 shadow-lg shadow-orange-500/30 font-bold">
                Get Started Now
              </Link>
              <button className="btn-outline text-lg w-full sm:w-auto px-8 py-4 bg-white font-semibold shadow-sm shadow-slate-200">
                How it Works
              </button>
            </div>
          </div>

          {/* Hero Illustration Placeholder */}
          <div className="relative z-10 mx-auto w-full max-w-lg lg:max-w-xl">
            {/* Background design block */}
            <div className="absolute inset-0 bg-teal-600/10 rounded-[40px] rotate-3 transform-gpu"></div>
            <div className="relative bg-teal-600 rounded-[32px] overflow-hidden aspect-[4/3] shadow-2xl border-4 border-white">
              <img src="../dist/assets/Skin-IMG-1.jpg" alt="image-not-found" className="w-full h-full object-cover rounded-t-3xl" />
              {/* Doctor illustration simulation */}
              {/* <div className="absolute inset-0 flex items-center justify-center p-8 bg-gradient-to-t from-teal-800 to-teal-500">
                <div className="w-full h-full relative">
                  <div className="absolute bottom-0 inset-x-0 h-48 bg-white/10 rounded-t-[100px] backdrop-blur-sm -mb-4"></div>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-40 h-64 bg-slate-100 rounded-t-3xl border-4 border-slate-200">
                    <img src="" alt="image-not-found" className="w-full h-full object-cover rounded-t-3xl" />
                  </div>
                  <div className="absolute bottom-56 left-1/2 -translate-x-1/2 w-24 h-24 bg-amber-800/80 rounded-[40px]"></div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-slate-100">
          <div className="p-8 lg:p-12 flex flex-col items-center justify-center text-center">
            <span className="text-4xl lg:text-5xl font-extrabold text-brand-accent mb-2">72%</span>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Diagnostic Accuracy</span>
          </div>
          <div className="p-8 lg:p-12 flex flex-col items-center justify-center text-center">
            <span className="text-4xl lg:text-5xl font-extrabold text-brand-accent mb-2">10+</span>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Global Users</span>
          </div>
          <div className="p-8 lg:p-12 flex flex-col items-center justify-center text-center">
            <span className="text-4xl lg:text-5xl font-extrabold text-brand-accent mb-2">4+</span>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Specialists Joined</span>
          </div>
          <div className="p-8 lg:p-12 flex flex-col items-center justify-center text-center">
            <span className="text-4xl lg:text-5xl font-extrabold text-brand-accent mb-2">24/7</span>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Instant Analysis</span>
          </div>
        </div>
      </section>

      {/* 3 Steps Section */}
      <section className="py-24 bg-slate-50 px-6 lg:px-24">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-6">Three Simple Steps to Clarity</h2>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Our AI-driven analysis simplifies the diagnostic process, ensuring you get the answers you need in minutes.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 transition-transform duration-300">
            <div className="w-14 h-14 rounded-2xl bg-orange-100 text-brand-accent flex items-center justify-center mb-6">
              <Camera size={28} strokeWidth={2} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">1. Capture Photo</h3>
            <p className="text-slate-500 leading-relaxed">
              Securely take a clear photo of the affected skin area through our HIPAA-compliant mobile interface.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 transition-transform duration-300">
            <div className="w-14 h-14 rounded-2xl bg-orange-100 text-brand-accent flex items-center justify-center mb-6">
              <Activity size={28} strokeWidth={2} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">2. AI Analysis</h3>
            <p className="text-slate-500 leading-relaxed">
              Our neural network processes the image against a database of 5M+ clinical cases for precise results.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 transition-transform duration-300">
            <div className="w-14 h-14 rounded-2xl bg-orange-100 text-brand-accent flex items-center justify-center mb-6">
              <FileText size={28} strokeWidth={2} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">3. Clinical Report</h3>
            <p className="text-slate-500 leading-relaxed">
              Receive a comprehensive report with next steps and direct access to local dermatologists if needed.
            </p>
          </div>

        </div>
      </section>

      {/* Features: Patients */}
      <section className="py-24 px-6 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Mockup UI representation */}
          <div className="relative">
            {/* <img src="" alt="image-not-found" className="w-full h-full object-cover rounded-t-3xl" /> */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 rounded-2xl p-4 shadow-sm h-48 border border-slate-100 flex flex-col justify-between">
                <div className="h-2 w-12 bg-slate-200 rounded-full"></div>
                {/* <div className="text-sm font-bold">History Tracking</div> */}
                <img src="../dist/assets/Skin-IMG-1.jpg" alt="image-not-found" className="w-full h-full object-cover" />
              </div>
              <div className="bg-slate-900 rounded-2xl p-8 shadow-xl h-48 flex flex-col justify-end text-white">
                {/* <div className="text-sm font-bold mb-1">Progress Monitoring</div> */}
                <img src="../dist/assets/Skin-IMG-2.jpg" alt="image-not-found" className="w-full h-full object-cover" />
                <div className="w-full h-1 bg-slate-700 rounded-full overflow-hidden mt-4">
                  <div className="w-2/3 h-full bg-orange-500 rounded-full"></div>

                </div>
              </div>
              <div className="bg-slate-800 rounded-2xl p-4 shadow-lg h-48 flex items-center justify-center">
                <div className="text-center">
                  {/* <div className="text-4xl mb-2 font-bold text-white tracking-widest border px-2 py-1 rounded inline-block bg-gradient-to-t from-slate-900/50">ASSESSMENT</div> */}
                  {/* <div className="text-sm font-medium text-slate-300 mt-2">Risk Assessment</div> */}
                  <img src="../dist/assets/Skin-IMG-2.jpg" alt="image-not-found" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="bg-[#3a5a40] rounded-2xl p-4 shadow-sm h-48 flex flex-col justify-end text-white border border-[#2c4731]">
                {/* <div className="text-xl font-extrabold tracking-tight mb-1">COMMUNITY</div>
                <div className="text-sm font-medium text-[#a3b18a] mb-4">SUPPORT</div>
                <div className="text-xs font-bold">Specialist Chat</div> */}
                <img src="../dist/assets/Skin-IMG-1.jpg" alt="image-not-found" className="w-full h-full object-cover " />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-6">Designed for Patients</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Take control of your dermatological health with intuitive tools built for long-term monitoring and early intervention.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="mt-1 bg-orange-100 text-brand-accent rounded-full p-1 shrink-0"><CheckCircle2 size={20} /></div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Personal Health Dashboard</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">A centralized hub to view your entire scan history and risk profiles.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="mt-1 bg-orange-100 text-brand-accent rounded-full p-1 shrink-0"><CheckCircle2 size={20} /></div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Mole Mapping & Tracking</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">Side-by-side comparisons to monitor changes in skin spots over time.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="mt-1 bg-orange-100 text-brand-accent rounded-full p-1 shrink-0"><CheckCircle2 size={20} /></div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Instant Specialist Connection</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">One-click referrals to certified dermatologists in your local area.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Features: Clinicians */}
      <section className="py-24 px-6 lg:px-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <div className="order-2 lg:order-1">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-6">Empowering Clinicians</h2>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Augment your practice with AI-assisted clinical decision support. SkinSnap reduces diagnosis time and improves triage efficiency.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-brand-accent flex items-center justify-center mb-4">
                  <Activity size={20} />
                </div>
                <h4 className="font-bold text-slate-900 mb-2">Decision Support</h4>
                <p className="text-slate-500 text-sm leading-relaxed">AI-verified confidence scores to support your clinical findings.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-brand-accent flex items-center justify-center mb-4">
                  <Activity size={20} />
                </div>
                <h4 className="font-bold text-slate-900 mb-2">Smart Triage</h4>
                <p className="text-slate-500 text-sm leading-relaxed">Prioritize urgent cases based on AI risk stratification.</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative bg-gradient-to-br from-teal-500 to-teal-700 p-10 rounded-[32px] aspect-video sm:aspect-auto sm:h-96 shadow-2xl border-4 border-white shadow-teal-900/20 flex items-center justify-center overflow-hidden">
            <span className="text-white/100 tracking-widest text-lg font-bold text-4xl text-center">CLINICAL UI</span>
          </div>

        </div>
      </section>

      {/* Call To Action */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-orange-500 to-[#e85d04] rounded-[32px] p-12 lg:p-20 text-center relative shadow-xl shadow-orange-500/20">
          <div className="relative z-10">
            <h2 className="text-3xl lg:text-5xl font-extrabold text-white mb-6">Ready to take care of your skin?</h2>
            <p className="text-orange-100 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              Join thousands of users and clinicians already using SkinSnap for earlier, safer detection.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/login" className="bg-white text-orange-600 hover:bg-orange-50 font-bold px-8 py-4 rounded-xl transition-colors">
                Get Started Free
              </Link>
              <button className="bg-transparent text-white border-2 border-orange-300 hover:bg-orange-600/50 font-bold px-8 py-4 rounded-xl transition-colors">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111827] text-white py-16 px-6 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-md bg-white text-[#111827] flex items-center justify-center font-bold">S</div>
              <span className="text-2xl font-bold tracking-tight">SkinSnap</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed pr-8">
              Advancing dermatological care through artificial intelligence and clinical expertise.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">For Patients</a></li>
              <li><a href="#" className="hover:text-white transition-colors">For Doctors</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Research</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FDA Compliance</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © 2026 SkinSnap AI, Inc. All rights reserved. Disclaimer: AI analysis is not a definitive diagnosis.
          </p>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-800"></div>
            <div className="w-8 h-8 rounded-full bg-slate-800"></div>
          </div>
        </div>
      </footer>

    </div>
  );
}
