import React from 'react';
import { useElection } from '../context/ElectionContext';
import { 
  Users, 
  BookOpen, 
  Code2, 
  MessageSquare, 
  Award
} from 'lucide-react';

export const AboutCRSection: React.FC = () => {
  const { positionRole, positionTitle, title, maxVotes } = useElection();
  const duties = [
    {
      title: "Faculty & Student Liaison",
      desc: "Communicating student concerns, scheduling assignment extensions with instructors, and organizing lab slot arrangements.",
      icon: <MessageSquare className="w-5 h-5 text-sky-400" />
    },
    {
      title: "Hackathons & Coding Circles",
      desc: "Coordinating peer-to-peer coding sessions, group project showcases, and tech workshop series throughout the semester.",
      icon: <Code2 className="w-5 h-5 text-blue-400" />
    },
    {
      title: "Academic Resource Sharing",
      desc: "Managing shared repositories for recorded lectures, assignment sample codes, curated cheat sheets, and study materials.",
      icon: <BookOpen className="w-5 h-5 text-amber-400" />
    },
    {
      title: "Student Welfare & Inclusivity",
      desc: "Ensuring every classmate receives academic guidance, assistance with development tools, and mentorship opportunities.",
      icon: <Award className="w-5 h-5 text-amber-300" />
    }
  ];

  return (
    <section id="about" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          
          {/* Left Column: Role Details */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-400/10 border border-amber-400/25 rounded-full text-[10px] uppercase font-bold text-amber-300 tracking-[0.2em]">
              <Users className="w-3.5 h-3.5 text-amber-400" />
              <span>Student Leadership</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white leading-tight">
              The Role of the <span className="font-bold text-sky-400 italic">{positionRole}</span>
            </h2>

            <p className="text-slate-300 text-sm leading-relaxed">
              At <strong className="text-sky-400 font-semibold">HITMS</strong>, the {positionRole} is the primary democratic voice connecting students with industry mentors, program directors, and faculty leadership.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {duties.map((duty, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-900/60 border border-sky-400/15 hover:border-sky-400/35 transition-all space-y-2 backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    {duty.icon}
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">{duty.title}</h4>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{duty.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: HITMS Vision Card */}
          <div className="p-8 rounded-3xl bg-slate-900/60 border border-sky-400/15 shadow-2xl backdrop-blur-md relative overflow-hidden space-y-6">
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 blur-3xl rounded-full pointer-events-none" />

            <div className="flex items-center gap-3">
              <div 
                className="px-2.5 h-12 rounded-2xl flex items-center justify-center font-black text-white text-sm border border-amber-400/40"
                style={{ background: 'linear-gradient(135deg, #2563eb, #38bdf8)' }}
              >
                HITMS
              </div>
              <div>
                <h3 className="text-base font-bold text-white tracking-wide uppercase text-xs">About HITMS Voting</h3>
                <p className="text-xs text-slate-400">{positionTitle} • Student Empowerment & Leadership</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              HITMS provides students with a transparent, real-time digital election platform to elect their {positionRole} across academic programs and campus initiatives.
            </p>

            <div className="p-4 rounded-2xl bg-[#060d1f]/70 border border-sky-400/15 space-y-2.5 font-mono text-xs">
              <div className="flex justify-between text-slate-400">
                <span className="text-[10px] uppercase tracking-wider text-slate-500">Election Title:</span>
                <span className="text-white font-bold">{title}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span className="text-[10px] uppercase tracking-wider text-slate-500">Election Target:</span>
                <span className="text-sky-400 font-bold">{maxVotes} Votes (HITMS Cohort)</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span className="text-[10px] uppercase tracking-wider text-slate-500">Validation Rule:</span>
                <span className="text-white font-bold">4–15 Alphanumeric ID</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span className="text-[10px] uppercase tracking-wider text-slate-500">Elected Role:</span>
                <span className="text-amber-300 font-bold">{positionRole}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
