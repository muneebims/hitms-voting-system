import React from 'react';
import { useElection } from '../context/ElectionContext';
import { 
  ShieldCheck, 
  Hash, 
  Users, 
  Lock, 
  Trophy, 
  AlertCircle,
  FileCheck2,
  Clock
} from 'lucide-react';

export const RulesSection: React.FC = () => {
  const { maxVotes, positionTitle } = useElection();

  const rules = [
    {
      icon: <Hash className="w-6 h-6 text-sky-400" />,
      title: "Valid HITMS Student ID (4–15 Chars)",
      desc: "Voters must possess a valid HITMS alphanumeric Student ID between 4 and 15 characters (e.g., 24BSCS001 or 1384021). Invalid ID formats are rejected."
    },
    {
      icon: <Users className="w-6 h-6 text-blue-400" />,
      title: "One Student, One Vote",
      desc: "Each registered student ID is permitted to cast exactly one ballot. Duplicate submissions with the same student ID are automatically blocked."
    },
    {
      icon: <Clock className="w-6 h-6 text-amber-400" />,
      title: `${maxVotes} Total Vote Hard Cap`,
      desc: `The ${positionTitle} election operates on a configured maximum capacity of ${maxVotes} votes. Voting buttons lock immediately once the ${maxVotes}th vote is cast.`
    },
    {
      icon: <Trophy className="w-6 h-6 text-amber-300" />,
      title: "Automated Winner / Tie Declaration",
      desc: `Upon recording the ${maxVotes}th vote, the system automatically tallies results, plays celebration fanfare, and declares the winner or tie.`
    },
    {
      icon: <Lock className="w-6 h-6 text-sky-300" />,
      title: "Secret & Cryptographic Ballot",
      desc: "Your chosen candidate is encrypted, generating an anonymous HITMS digital receipt hash for self-verification while preserving voter privacy."
    },
    {
      icon: <FileCheck2 className="w-6 h-6 text-blue-300" />,
      title: "Self-Service Vote Verification",
      desc: "Students can verify their voting status at any time by entering their HITMS Student ID in the top navigation 'Check Status' portal."
    }
  ];

  return (
    <section id="rules" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-400/10 border border-amber-400/25 rounded-full mb-3 text-[10px] uppercase font-bold text-amber-300 tracking-[0.2em]">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>Electoral Integrity</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white">
            Election <span className="font-bold text-sky-400 italic">Protocols</span>
          </h2>
          <p className="mt-2 text-slate-400 text-sm">
            Guaranteed transparency, democratic fairness, and strict {maxVotes}-vote limit enforcement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rules.map((rule, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-3xl bg-slate-900/60 border border-sky-400/15 hover:border-sky-400/40 transition-all duration-300 shadow-xl space-y-3 backdrop-blur-md"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#060d1f]/80 border border-sky-400/20 flex items-center justify-center">
                {rule.icon}
              </div>
              <h3 className="text-sm font-bold text-white tracking-wide uppercase">{rule.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{rule.desc}</p>
            </div>
          ))}
        </div>

        {/* Highlight Note */}
        <div className="mt-10 p-5 rounded-2xl bg-sky-500/10 border border-sky-400/25 max-w-3xl mx-auto flex items-center gap-3.5 text-xs text-slate-300 backdrop-blur-md">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />
          <span>
            <strong className="text-white">Official Notice:</strong> All student ID validations and vote receipts are recorded strictly for election audit verification. The system administrator cannot alter individual cast ballots without a complete election reset.
          </span>
        </div>

      </div>
    </section>
  );
};
