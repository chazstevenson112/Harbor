import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Activity, Brain, ShieldCheck, Apple, ChevronRight, CheckCircle2, AlertCircle, FileText } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';

const LandingPage: React.FC = () => {
  const [activeArc, setActiveArc] = useState<0 | 1 | 2>(0);
  const arcRef = useRef<HTMLDivElement>(null);

  // Simple scroll listener to change active arc based on scroll position within the section
  useEffect(() => {
    const handleScroll = () => {
      if (arcRef.current) {
        const rect = arcRef.current.getBoundingClientRect();
        const height = rect.height;
        // Divide the section into 3 parts
        const progress = Math.abs(rect.top) / height;
        
        if (rect.top > 0) setActiveArc(0);
        else if (progress < 0.33) setActiveArc(0);
        else if (progress < 0.66) setActiveArc(1);
        else setActiveArc(2);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="w-full text-slate-200 selection:bg-brand-blue/30">
      
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(96,165,250,0.1),_transparent_70%)]" />
        
        <div className="container mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/20 text-brand-blue text-xs font-mono tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
              <span>System Operational</span>
            </div>
            
            <h1 className="font-jakarta font-bold text-5xl md:text-7xl leading-[1.1] tracking-tight text-white">
              Make aging <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-400 to-slate-600">less chaotic.</span>
            </h1>
            
            <p className="font-inter text-lg text-slate-400 max-w-md leading-relaxed">
              The operating system for adult children caring for aging parents. Replace nagging with systems, and anxiety with quiet vigilance.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/dashboard" className="px-8 py-4 bg-white text-black font-jakarta font-bold rounded-lg hover:bg-slate-200 transition-colors flex items-center justify-center">
                Launch Demo
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <button className="px-8 py-4 glass-panel text-slate-300 font-jakarta font-semibold rounded-lg hover:bg-white/10 transition-colors">
                How it works
              </button>
            </div>
          </div>

          <div className="relative h-[600px] w-full hidden md:flex items-center justify-center">
            {/* Abstract Phone UI Mockup */}
            <div className="absolute w-[300px] h-[580px] bg-black border-4 border-slate-800 rounded-[3rem] shadow-2xl overflow-hidden z-20 transform rotate-[-5deg] hover:rotate-0 transition-all duration-700">
              <div className="absolute top-0 left-0 right-0 h-6 bg-black z-30 rounded-t-[2.5rem] flex justify-center pt-2">
                <div className="w-20 h-4 bg-slate-900 rounded-full" />
              </div>
              
              {/* Screen Content */}
              <div className="h-full w-full bg-slate-950 p-6 pt-12 flex flex-col space-y-6">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-slate-500 text-xs font-mono uppercase">Next Visit</p>
                    <h3 className="text-white font-jakarta font-bold text-2xl">Dr. Kouch</h3>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-brand-blue/20 flex items-center justify-center text-brand-blue">
                    <Activity size={20} />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-brand-amber/10 border border-brand-amber/20 rounded-xl">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="text-brand-amber shrink-0 mt-0.5" size={18} />
                      <div>
                        <h4 className="text-brand-amber font-bold text-sm">High Priority</h4>
                        <p className="text-brand-amber/80 text-xs mt-1">Ask about the dizziness spells after breakfast.</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                    <p className="text-slate-400 text-xs font-mono mb-2">VITALS SNAPSHOT</p>
                    <div className="flex justify-between items-baseline">
                      <span className="text-slate-200 font-medium">BP Average</span>
                      <span className="text-white font-mono text-xl">135/85</span>
                    </div>
                  </div>
                </div>

                <div className="mt-auto">
                  <button className="w-full py-3 bg-brand-blue text-white font-bold rounded-lg shadow-lg shadow-brand-blue/20">
                    Start Lobby Mode
                  </button>
                </div>
              </div>
            </div>

            {/* Decorative background elements behind phone */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-brand-blue/20 rounded-full blur-[100px] -z-10" />
          </div>
        </div>
      </section>

      {/* THE GAP VISUALIZATION */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto max-w-4xl px-6">
          <div className="text-center mb-16">
            <h2 className="font-jakarta font-bold text-3xl md:text-4xl text-white mb-4">The Gap of Uncertainty</h2>
            <p className="text-slate-400 text-lg">What happens between doctor visits creates 90% of the anxiety.</p>
          </div>

          <div className="relative h-[400px] w-full flex justify-between items-center max-w-2xl mx-auto">
            {/* Visit A */}
            <div className="flex flex-col items-center z-10 group">
              <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center group-hover:bg-slate-700 transition-colors">
                <FileText className="text-slate-400" />
              </div>
              <p className="mt-4 font-mono text-xs text-slate-500 uppercase tracking-widest">Oct 12</p>
              <p className="text-white font-bold">Visit A</p>
            </div>

            {/* The Line / Fog */}
            <div className="absolute top-8 left-16 right-16 h-[2px] bg-gradient-to-r from-slate-700 via-slate-800 to-slate-700">
               {/* Fog Overlay */}
               <div className="absolute inset-0 -top-12 -bottom-12 bg-slate-900/10 backdrop-blur-sm z-0 flex items-center justify-center">
                  <div className="bg-brand-emerald/10 border border-brand-emerald/20 px-4 py-1 rounded-full flex items-center space-x-2 animate-pulse">
                    <div className="w-2 h-2 bg-brand-emerald rounded-full"></div>
                    <span className="text-brand-emerald text-xs font-mono uppercase tracking-wider">Quiet Vigilance</span>
                  </div>
               </div>
            </div>

            {/* Visit B */}
            <div className="flex flex-col items-center z-10 group">
              <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center group-hover:bg-white transition-colors">
                <FileText className="text-slate-400 group-hover:text-black transition-colors" />
              </div>
              <p className="mt-4 font-mono text-xs text-slate-500 uppercase tracking-widest">Jan 12</p>
              <p className="text-white font-bold">Visit B</p>
            </div>
          </div>
        </div>
      </section>

      {/* THREE ARCS - Sticky Scroll */}
      <section ref={arcRef} className="min-h-[200vh] relative py-24 bg-[#080c14]">
        <div className="sticky top-24 container mx-auto max-w-6xl px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          
          {/* Left Content */}
          <div className="space-y-12 py-12">
            <div className={`transition-opacity duration-500 ${activeArc === 0 ? 'opacity-100' : 'opacity-30'}`}>
              <h3 className="text-brand-emerald font-mono text-sm uppercase tracking-widest mb-2">01. Between Visits</h3>
              <h2 className="text-4xl font-jakarta font-bold text-white mb-4">Quiet Vigilance</h2>
              <p className="text-slate-400 text-lg">Passive monitoring of Apple Health signals and manual "Hazard Hunts". Know mom is okay without calling every 4 hours.</p>
            </div>

            <div className={`transition-opacity duration-500 ${activeArc === 1 ? 'opacity-100' : 'opacity-30'}`}>
              <h3 className="text-brand-amber font-mono text-sm uppercase tracking-widest mb-2">02. During Visits</h3>
              <h2 className="text-4xl font-jakarta font-bold text-white mb-4">High Stakes Advocacy</h2>
              <p className="text-slate-400 text-lg">Lobby Mode turns waiting room anxiety into prepared confidence. Present data, not anecdotes.</p>
            </div>

            <div className={`transition-opacity duration-500 ${activeArc === 2 ? 'opacity-100' : 'opacity-30'}`}>
              <h3 className="text-brand-blue font-mono text-sm uppercase tracking-widest mb-2">03. After Visits</h3>
              <h2 className="text-4xl font-jakarta font-bold text-white mb-4">The Debrief</h2>
              <p className="text-slate-400 text-lg">Instantly update medication lists, schedule the next milestone, and share a summary with siblings.</p>
            </div>
          </div>

          {/* Right Visuals */}
          <div className="relative h-[500px] w-full flex items-center justify-center">
            {/* Visual 1: Green Ring */}
            <div className={`absolute transition-all duration-700 transform ${activeArc === 0 ? 'opacity-100 scale-100' : 'opacity-0 scale-90 translate-y-10'}`}>
              <div className="w-80 h-80 rounded-full border-4 border-slate-800 flex items-center justify-center relative">
                <div className="absolute inset-0 rounded-full border-4 border-brand-emerald/30 border-t-brand-emerald animate-spin-slow" />
                <div className="text-center">
                  <div className="text-6xl font-jakarta font-bold text-white mb-2">98%</div>
                  <div className="text-brand-emerald font-mono text-sm uppercase tracking-wider">All Systems Stable</div>
                </div>
              </div>
            </div>

             {/* Visual 2: Lobby Mode Card */}
             <div className={`absolute w-full max-w-sm transition-all duration-700 transform ${activeArc === 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-90 translate-y-10'}`}>
              <GlassCard className="bg-slate-900 border-brand-amber/20">
                <div className="flex justify-between items-center mb-6">
                  <h4 className="text-white font-bold text-xl">The Agenda</h4>
                  <span className="px-2 py-1 bg-brand-amber/20 text-brand-amber text-xs rounded uppercase font-bold">In Progress</span>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded border border-brand-amber flex-shrink-0" />
                    <p className="text-lg text-slate-200 leading-tight">Discuss the increase in tremors after breakfast.</p>
                  </div>
                  <div className="flex items-start space-x-3 opacity-50">
                     <CheckCircle2 className="text-brand-emerald" />
                    <p className="text-lg text-slate-200 leading-tight line-through">Review blood pressure logs.</p>
                  </div>
                </div>
              </GlassCard>
            </div>

            {/* Visual 3: Debrief */}
            <div className={`absolute w-full max-w-sm transition-all duration-700 transform ${activeArc === 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-90 translate-y-10'}`}>
               <GlassCard className="bg-slate-900 border-brand-blue/20">
                <div className="flex items-center space-x-4 mb-6">
                   <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center">
                      <span className="font-bold text-white">JD</span>
                   </div>
                   <div>
                     <h4 className="text-white font-bold">Visit Summary</h4>
                     <p className="text-slate-400 text-xs">Shared with Sibling</p>
                   </div>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="h-2 bg-slate-800 rounded w-full" />
                  <div className="h-2 bg-slate-800 rounded w-5/6" />
                  <div className="h-2 bg-slate-800 rounded w-4/6" />
                </div>
                <div className="p-3 bg-brand-blue/10 rounded border border-brand-blue/20 text-brand-blue text-sm font-mono">
                  New Med: Lisinopril 10mg
                </div>
              </GlassCard>
            </div>

          </div>
        </div>
      </section>

      {/* FOUR PILLARS */}
      <section className="py-24 container mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-jakarta font-bold text-white mb-12 text-center">Comprehensive Coverage</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <PillarCard icon={Brain} title="Heart & Brain" desc="Stroke risk, BP control, cognitive signals." color="text-rose-400" />
          <PillarCard icon={ShieldCheck} title="Checkups & Cancer" desc="Screenings, vaccinations, preventive maintenance." color="text-brand-blue" />
          <PillarCard icon={Activity} title="Mobility & Safety" desc="Fall risk, home hazards, medication safety." color="text-brand-amber" />
          <PillarCard icon={Apple} title="Metabolic Health" desc="Diabetes, kidney function, weight stability." color="text-brand-emerald" />
        </div>
      </section>

      {/* FAMILY GRAPH */}
      <section className="py-24 border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-2xl font-jakarta font-bold text-slate-300 mb-8">The Care Team</h2>
            <div className="flex justify-center items-center space-x-4 md:space-x-12">
               <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-brand-blue flex items-center justify-center mb-3">
                    <span className="text-white font-bold">You</span>
                  </div>
                  <span className="text-xs font-mono uppercase text-brand-blue">Admin</span>
               </div>
               
               <div className="h-[2px] w-12 md:w-24 bg-slate-700" />

               <div className="flex flex-col items-center relative">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 border-4 border-slate-600 flex items-center justify-center mb-3 shadow-2xl">
                    <span className="text-white text-2xl font-bold">Mom</span>
                  </div>
                  <span className="text-xs font-mono uppercase text-slate-400">Patient</span>
               </div>

               <div className="h-[2px] w-12 md:w-24 bg-slate-700" />

               <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center mb-3">
                    <span className="text-slate-300 font-bold">Bro</span>
                  </div>
                  <span className="text-xs font-mono uppercase text-slate-500">Contributor</span>
               </div>
            </div>
        </div>
      </section>

      <footer className="py-12 border-t border-white/5 text-center text-slate-600 text-sm">
        <p>&copy; 2024 Harbor Health OS. Built for the sandwich generation.</p>
      </footer>
    </div>
  );
};

const PillarCard: React.FC<{ icon: any, title: string, desc: string, color: string }> = ({ icon: Icon, title, desc, color }) => (
  <GlassCard className="h-full">
    <Icon className={`${color} mb-4`} size={32} />
    <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
  </GlassCard>
);

export default LandingPage;