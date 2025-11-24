import React from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Brain, ShieldCheck, Activity, Apple, CheckCircle2, AlertTriangle, ArrowRight, CalendarClock } from 'lucide-react';
import { Pillar, PillarKey } from '../types';

// Mock Data
const PILLARS: Pillar[] = [
  {
    key: 'heart_brain',
    label: 'Heart & Brain',
    status: 'stable',
    last_checked: new Date().toISOString(),
    metrics: [{ label: 'BP (Avg)', value: '128/82' }, { label: 'RHR', value: '72 bpm' }]
  },
  {
    key: 'metabolic',
    label: 'Metabolic',
    status: 'stable',
    last_checked: new Date().toISOString(),
    metrics: [{ label: 'Weight', value: '142 lbs', trend: 'flat' }, { label: 'Glucose', value: '98 mg/dL' }]
  },
  {
    key: 'mobility_safety',
    label: 'Mobility',
    status: 'warning',
    last_checked: new Date().toISOString(),
    metrics: [{ label: 'Steps (7d)', value: '2,400', trend: 'down' }, { label: 'Fall Risk', value: 'Moderate' }]
  },
  {
    key: 'checkups_cancer',
    label: 'Prevention',
    status: 'stable',
    last_checked: new Date().toISOString(),
    metrics: [{ label: 'Next Screen', value: 'Mammo (Oct)' }]
  }
];

const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen pb-24 px-6 pt-8 md:pt-12 max-w-5xl mx-auto">
      
      {/* HEADER: PASSIVE PEACE */}
      <div className="mb-12 flex flex-col md:flex-row items-center md:items-start gap-8">
        <div className="relative w-40 h-40 shrink-0">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="80" cy="80" r="70" className="stroke-slate-800" strokeWidth="8" fill="transparent" />
            <circle cx="80" cy="80" r="70" className="stroke-brand-emerald" strokeWidth="8" fill="transparent" strokeDasharray="440" strokeDashoffset="44" strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-white font-jakarta">90%</span>
            <span className="text-[10px] uppercase font-mono text-brand-emerald tracking-wider">Stable</span>
          </div>
        </div>

        <div className="text-center md:text-left pt-4">
          <h1 className="text-3xl md:text-4xl font-jakarta font-bold text-white mb-2">Mom is stable.</h1>
          <p className="text-slate-400 text-lg">No critical alerts generated this week. Quiet vigilance is active.</p>
          <div className="mt-6 inline-flex items-center space-x-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
            <div className="w-2 h-2 rounded-full bg-brand-emerald animate-pulse"></div>
            <span className="text-xs text-slate-300 font-mono">Last synced: 14 mins ago (Apple Health)</span>
          </div>
        </div>
      </div>

      {/* TASKS */}
      <div className="mb-12">
        <h3 className="text-slate-400 font-mono text-xs uppercase tracking-widest mb-4 ml-1">Requires Attention</h3>
        <GlassCard className="border-l-4 border-l-brand-amber flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
                <div className="p-3 bg-brand-amber/10 text-brand-amber rounded-full">
                    <CalendarClock size={24} />
                </div>
                <div>
                    <h4 className="text-white font-bold text-lg">Quarterly Hazard Hunt</h4>
                    <p className="text-slate-400 text-sm">Due in 3 days. Check rugs and bathroom rails.</p>
                </div>
            </div>
            <button className="px-6 py-2 bg-white text-black font-bold rounded-lg hover:bg-slate-200 transition-colors text-sm w-full md:w-auto">
                Start Check
            </button>
        </GlassCard>
      </div>

      {/* PILLAR GRID */}
      <div>
        <h3 className="text-slate-400 font-mono text-xs uppercase tracking-widest mb-4 ml-1">The Four Pillars</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PILLARS.map((pillar) => (
            <PillarTile key={pillar.key} pillar={pillar} />
          ))}
        </div>
      </div>
    </div>
  );
};

const PillarTile: React.FC<{ pillar: Pillar }> = ({ pillar }) => {
  const getIcon = (key: PillarKey) => {
    switch(key) {
      case 'heart_brain': return Brain;
      case 'mobility_safety': return Activity;
      case 'metabolic': return Apple;
      default: return ShieldCheck;
    }
  };

  const Icon = getIcon(pillar.key);
  const isHeart = pillar.key === 'heart_brain';
  const isWarning = pillar.status === 'warning';

  return (
    <GlassCard className={`relative overflow-hidden group ${isWarning ? 'border-brand-amber/30' : ''}`}>
      {/* Background Pulse for Heart */}
      {isHeart && (
         <div className="absolute top-4 right-4 w-24 h-24 bg-rose-500/10 rounded-full blur-2xl animate-pulse-slow pointer-events-none" />
      )}

      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${isWarning ? 'bg-brand-amber/10 text-brand-amber' : 'bg-white/5 text-slate-300'}`}>
            <Icon size={20} />
          </div>
          <span className="font-jakarta font-bold text-white text-lg">{pillar.label}</span>
        </div>
        
        {isWarning ? (
            <AlertTriangle className="text-brand-amber" size={20} />
        ) : (
            <CheckCircle2 className="text-brand-emerald" size={20} />
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 relative z-10">
        {pillar.metrics.map((metric, i) => (
            <div key={i}>
                <p className="text-slate-500 text-xs font-mono uppercase mb-1">{metric.label}</p>
                <p className={`font-mono text-lg ${isWarning && metric.trend === 'down' ? 'text-brand-amber' : 'text-slate-200'}`}>
                    {metric.value}
                </p>
            </div>
        ))}
      </div>

      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <ArrowRight className="text-slate-500" size={16} />
      </div>
    </GlassCard>
  );
};

export default Dashboard;