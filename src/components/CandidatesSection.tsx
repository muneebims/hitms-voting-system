import React from 'react';
import { useElection } from '../context/ElectionContext';
import { Candidate } from '../types';
import { 
  Vote, 
  CheckCircle2, 
  FileText, 
  Award, 
  Sparkles,
  TrendingUp,
  User
} from 'lucide-react';

interface CandidatesSectionProps {
  onSelectCandidateToVote: (candidateId: string) => void;
  onOpenManifestoModal: (candidateId?: string) => void;
}

export const CandidatesSection: React.FC<CandidatesSectionProps> = ({
  onSelectCandidateToVote,
  onOpenManifestoModal
}) => {
  const { candidates, totalVotes, isCompleted, isPaused, positionTitle, positionRole } = useElection();

  const maxCandidateVotes = candidates.reduce((m, c) => Math.max(m, c.votes), 0);
  const leadersCount = candidates.filter(c => c.votes === maxCandidateVotes).length;
  const isVotingOpen = !isCompleted && !isPaused;

  const gridColsClass =
    candidates.length === 1
      ? 'grid-cols-1 max-w-3xl mx-auto'
      : candidates.length === 2
        ? 'grid-cols-1 lg:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3';

  return (
    <section id="candidates" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-amber-400/10 border border-amber-400/25 rounded-full mb-3 text-[10px] uppercase font-bold text-amber-300 tracking-[0.2em]">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>Official Ballot • {positionTitle}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white">
            Meet the <span className="font-bold text-sky-400 italic">Candidates</span>
          </h2>
          <p className="mt-2 text-slate-400 text-sm">
            Review their academic agendas, manifestos, and vision for the HITMS {positionRole} election.
          </p>
        </div>

        {/* Candidate Cards Grid */}
        {candidates.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-slate-900/60 border border-sky-400/15 space-y-3 backdrop-blur-md">
            <User className="w-10 h-10 text-slate-500 mx-auto" />
            <h3 className="text-base font-bold text-white">No Candidates on Ballot Yet</h3>
            <p className="text-xs text-slate-400">
              An election commissioner can add candidates from the Admin Portal.
            </p>
          </div>
        ) : (
        <div className={`grid ${gridColsClass} gap-8`}>
          {candidates.map((candidate: Candidate, index: number) => {
            const votePercent = totalVotes > 0 
              ? Math.round((candidate.votes / totalVotes) * 100) 
              : 0;

            const isLeading = totalVotes > 0 && candidate.votes === maxCandidateVotes && leadersCount === 1;
            const accent = candidate.accentColor || '#38BDF8';
            const handleCardClick = () => {
              if (isVotingOpen) {
                onSelectCandidateToVote(candidate.id);
              } else {
                onOpenManifestoModal(candidate.id);
              }
            };

            return (
              <div 
                key={candidate.id}
                id={`candidate-card-${candidate.id}`}
                role="button"
                tabIndex={0}
                onClick={handleCardClick}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick();
                  }
                }}
                className="relative group cursor-pointer bg-slate-900/60 border border-sky-400/15 hover:border-sky-400/45 hover:-translate-y-1 p-7 sm:p-9 rounded-3xl backdrop-blur-md overflow-hidden transition-all duration-300 shadow-2xl hover:shadow-blue-500/10 flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-sky-400/50"
              >
                {/* Watermark Index Number */}
                <div className="absolute top-4 right-6 opacity-10 text-6xl font-black italic select-none text-sky-300 pointer-events-none">
                  {String(index + 1).padStart(2, '0')}
                </div>

                {/* Candidate Content Body */}
                <div>
                  <div className="flex flex-col sm:flex-row items-start gap-6 pb-6 border-b border-sky-400/10">
                    <div
                      className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-slate-800 border-2 flex-shrink-0 overflow-hidden relative shadow-lg flex items-center justify-center"
                      style={{ borderColor: `${accent}88` }}
                    >
                      {candidate.photoUrl ? (
                        <img 
                          src={candidate.photoUrl} 
                          alt={candidate.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-12 h-12 text-slate-500" />
                      )}
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#060d1f]/85 backdrop-blur-sm text-amber-300 font-mono text-[10px] font-bold border border-amber-400/30">
                        C-{String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="flex flex-col justify-between flex-1 min-h-[120px] min-w-0">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-2xl font-bold text-white tracking-tight group-hover:text-sky-300 transition-colors">
                            {candidate.name}
                          </h3>
                          {isLeading && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-amber-400/15 text-amber-300 text-[10px] font-bold uppercase tracking-wider border border-amber-400/30">
                              <TrendingUp className="w-3 h-3" /> Leading
                            </span>
                          )}
                        </div>
                        <p className="text-sky-400 text-xs font-bold uppercase tracking-widest mt-1">
                          {candidate.track}
                        </p>
                        <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                          {candidate.rollNumber} • {candidate.batch}
                        </p>
                      </div>

                      <div className="flex items-baseline gap-2 mt-4">
                        <span className="text-3xl sm:text-4xl font-black text-white font-mono">
                          {candidate.votes}
                        </span>
                        <span className="text-slate-400 text-xs sm:text-sm font-semibold uppercase tracking-wider">
                          VOTES ({votePercent}%)
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Candidate Tagline */}
                  <div className="mt-5 p-3.5 rounded-xl bg-sky-500/10 border border-sky-400/20 text-sky-200 text-xs font-medium italic">
                    "{candidate.tagline}"
                  </div>

                  {/* Bio */}
                  <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {candidate.bio}
                  </p>

                  {/* Key Manifesto Highlights */}
                  <div className="mt-5">
                    <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] text-slate-400 mb-2.5 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      Key Priorities & Action Points
                    </h4>
                    <ul className="space-y-2">
                      {candidate.manifestoPoints.slice(0, 3).map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skills & Focus Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {candidate.skills.map((skill, sIdx) => (
                      <span 
                        key={sIdx}
                        className="px-2.5 py-1 rounded bg-[#060d1f]/60 text-slate-300 text-[11px] font-medium border border-sky-400/15"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Card Actions */}
                <div className="mt-6 pt-5 border-t border-sky-400/10 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectCandidateToVote(candidate.id);
                    }}
                    disabled={isCompleted || isPaused}
                    className={`w-full sm:flex-1 py-4 font-bold uppercase tracking-widest text-xs rounded-xl shadow-xl transition-all flex items-center justify-center gap-2 ${
                      isCompleted
                        ? 'bg-white/5 text-slate-500 cursor-not-allowed border border-white/5'
                        : isPaused
                          ? 'bg-amber-900/40 text-amber-300 cursor-not-allowed border border-amber-500/35'
                          : 'bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white shadow-blue-600/25 active:scale-[0.99] cursor-pointer'
                    }`}
                    id={`vote-btn-${candidate.id}`}
                  >
                    <Vote className="w-4 h-4" />
                    <span>
                      {isCompleted 
                        ? 'Election Closed' 
                        : isPaused 
                          ? 'Voting Paused' 
                          : `Cast Vote for Candidate ${String(index + 1).padStart(2, '0')}`
                      }
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenManifestoModal(candidate.id);
                    }}
                    className="w-full sm:w-auto px-5 py-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-amber-300 text-xs uppercase tracking-widest font-bold border border-sky-400/20 hover:border-amber-400/35 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    id={`manifesto-btn-${candidate.id}`}
                  >
                    <FileText className="w-3.5 h-3.5 text-amber-400" />
                    <span>Manifesto</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        )}

      </div>
    </section>
  );
};
