import React, { useState } from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { ChevronDown, ChevronUp, Mic, Copy, Pill, HeartPulse, ListChecks } from 'lucide-react';
import { VisitPacket } from '../types';

// Mock Data
const MOCK_PACKET: VisitPacket = {
    visit_id: '123',
    med_list_version: 'v4.2 (Updated Oct 10)',
    med_count: 8,
    vitals_snapshot: {
        "BP (Avg)": "135/85",
        "Weight": "142 lbs",
        "RHR": "72 bpm"
    },
    questions: [
        { id: '1', text: "Why are the dizzy spells happening after breakfast?", status: 'pending', owner: 'me' },
        { id: '2', text: "Is the swollen ankle related to the new BP med?", status: 'pending', owner: 'me' },
        { id: '3', text: "Do we need a refill on the inhaler?", status: 'asked', owner: 'sibling' }
    ]
};

const LobbyMode: React.FC = () => {
  const [expandedSection, setExpandedSection] = useState<'agenda' | 'vitals' | 'meds'>('agenda');
  const [questions, setQuestions] = useState(MOCK_PACKET.questions);

  const toggleQuestion = (id: string) => {
    setQuestions(prev => prev.map(q => 
        q.id === id ? { ...q, status: q.status === 'asked' ? 'pending' : 'asked' } : q
    ));
  };

  return (
    <div className="min-h-screen pb-32 bg-black">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex justify-between items-center">
        <div>
            <p className="text-brand-blue font-mono text-xs uppercase tracking-wider">Lobby Mode</p>
            <h1 className="text-white font-jakarta font-bold text-xl">Dr. Kouch (Cardio)</h1>
        </div>
        <div className="px-3 py-1 bg-white/10 rounded border border-white/10 text-white font-mono text-sm">
            10:45 AM
        </div>
      </header>

      <main className="px-4 py-6 space-y-4 max-w-lg mx-auto">
        
        {/* SECTION 1: THE AGENDA (Default Expanded) */}
        <section>
             <AccordionHeader 
                title="The Agenda" 
                icon={ListChecks}
                isOpen={expandedSection === 'agenda'} 
                onClick={() => setExpandedSection(expandedSection === 'agenda' ? 'agenda' : 'agenda')} // Keep open logic simple for demo
                count={questions.filter(q => q.status === 'pending').length}
                color="text-brand-amber"
            />
            
            {expandedSection === 'agenda' && (
                <div className="mt-2 space-y-3 animate-slide-down">
                    {questions.map((q) => (
                        <div 
                            key={q.id} 
                            onClick={() => toggleQuestion(q.id)}
                            className={`
                                p-4 rounded-xl border transition-all duration-200 cursor-pointer
                                ${q.status === 'asked' 
                                    ? 'bg-slate-900/50 border-slate-800 opacity-50' 
                                    : 'bg-white/10 border-white/20 hover:bg-white/15'
                                }
                            `}
                        >
                            <div className="flex items-start gap-4">
                                <div className={`mt-1 w-6 h-6 rounded border flex items-center justify-center shrink-0 ${q.status === 'asked' ? 'bg-brand-emerald border-brand-emerald' : 'border-slate-400'}`}>
                                    {q.status === 'asked' && <span className="text-black font-bold text-sm">✓</span>}
                                </div>
                                <p className={`text-xl md:text-2xl font-medium leading-tight ${q.status === 'asked' ? 'text-slate-500 line-through' : 'text-slate-100'}`}>
                                    {q.text}
                                </p>
                            </div>
                        </div>
                    ))}
                    <p className="text-center text-slate-500 text-sm mt-4">Keep screen on. Don't let the doctor rush you.</p>
                </div>
            )}
        </section>

        {/* SECTION 2: VITALS (Collapsed by default) */}
        <section>
            <AccordionHeader 
                title="Vitals Snapshot" 
                icon={HeartPulse}
                isOpen={expandedSection === 'vitals'} 
                onClick={() => setExpandedSection(expandedSection === 'vitals' ? 'agenda' : 'vitals')}
                color="text-rose-400"
            />
             {expandedSection === 'vitals' && (
                <GlassCard className="mt-2 animate-slide-down">
                    <div className="grid grid-cols-2 gap-6">
                        {Object.entries(MOCK_PACKET.vitals_snapshot).map(([key, value]) => (
                            <div key={key}>
                                <p className="text-slate-400 text-xs font-mono uppercase mb-1">{key}</p>
                                <p className="text-white font-mono text-3xl">{value}</p>
                            </div>
                        ))}
                    </div>
                </GlassCard>
             )}
        </section>

        {/* SECTION 3: MEDS (Collapsed by default) */}
        <section>
            <AccordionHeader 
                title="Active Meds" 
                icon={Pill}
                isOpen={expandedSection === 'meds'} 
                onClick={() => setExpandedSection(expandedSection === 'meds' ? 'agenda' : 'meds')}
                count={MOCK_PACKET.med_count}
                color="text-brand-blue"
            />
            {expandedSection === 'meds' && (
                 <GlassCard className="mt-2 animate-slide-down">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-slate-400 text-sm">{MOCK_PACKET.med_list_version}</span>
                        <button className="flex items-center gap-2 text-brand-blue text-sm font-bold">
                            <Copy size={14} /> Copy Link
                        </button>
                    </div>
                    <div className="p-4 bg-black/40 rounded-lg border border-white/10 text-center">
                        <p className="text-slate-300">Show Full PDF</p>
                    </div>
                 </GlassCard>
            )}
        </section>

      </main>

      {/* FOOTER ACTION */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black to-transparent z-50">
          <button className="w-full h-16 bg-white text-black rounded-2xl font-jakarta font-bold text-lg flex items-center justify-center gap-3 shadow-lg shadow-white/10 hover:scale-[1.02] transition-transform active:scale-95">
             <Mic className="text-rose-600 animate-pulse" />
             Record Doctor's Summary
          </button>
      </div>
    </div>
  );
};

const AccordionHeader: React.FC<{ 
    title: string; 
    icon: any; 
    isOpen: boolean; 
    onClick: () => void;
    count?: number;
    color?: string;
}> = ({ title, icon: Icon, isOpen, onClick, count, color = 'text-white' }) => (
    <div 
        onClick={onClick}
        className={`
            w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-200 cursor-pointer
            ${isOpen ? 'bg-white/10 border-white/20' : 'bg-slate-900/40 border-white/5 hover:bg-white/5'}
        `}
    >
        <div className="flex items-center gap-3">
            <Icon className={color} size={24} />
            <span className={`font-jakarta font-bold text-lg ${isOpen ? 'text-white' : 'text-slate-400'}`}>{title}</span>
        </div>
        <div className="flex items-center gap-3">
            {count !== undefined && (
                <span className="bg-slate-800 text-slate-300 px-2 py-1 rounded text-xs font-mono font-bold">
                    {count}
                </span>
            )}
            {isOpen ? <ChevronUp className="text-slate-500" /> : <ChevronDown className="text-slate-500" />}
        </div>
    </div>
);

export default LobbyMode;