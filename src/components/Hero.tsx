import React from 'react';
import { useElection } from '../context/ElectionContext';
import { 
  Vote, 
  ShieldCheck, 
  Trophy, 
  AlertCircle, 
  Sparkles, 
  ArrowRight,
  User
} from 'lucide-react';

interface HeroProps {
  onOpenVoteModal: (candidateId?: string) => void;
  onOpenVerifyModal: () => void;
  onOpenManifestoModal: (candidateId?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenVoteModal,
  onOpenVerifyModal,
  onOpenManifestoModal
}) => {
  const { 
    title,
    positionTitle,
    positionRole,
    totalVotes, 
    maxVotes,
    remainingVotes, 
    participationPercent, 
    isCompleted, 
    isPaused, 
    winnerResult,
    openWinnerModal,
    candidates
  } = useElection();

  const progressPercent = Math.min(100, Math.max(0, (totalVotes / (maxVotes || 1)) * 100));
  const isVotingOpen = !isCompleted && !isPaused;

  const candidateGridClass =
    candidates.length <= 1
      ? 'grid-cols-1 max-w-2xl mx-auto'
      : candidates.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3';

  return (
    <section id="home" className="relative pt-12 pb-16 overflow-hidden">
      {/* Background Subtle Glow Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-96 bg-blue-600/15 blur-[130px] pointer-events-none rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Announcement / State Badge */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="px-4 py-1.5 bg-sky-500/10 border border-sky-400/25 rounded-full mb-4 inline-flex items-center gap-2 shadow-sm">
            <span className={`w-2 h-2 rounded-full ${isCompleted ? 'bg-amber-400' : isPaused ? 'bg-amber-400' : 'bg-sky-400 animate-pulse'}`} />
            <span className="text-[10px] uppercase font-bold text-amber-300 tracking-[0.2em]">
              {title} • {isCompleted ? 'Closed' : isPaused ? 'Paused' : 'Active'}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white">
            Choose Your <span className="font-bold text-sky-400 italic">{positionRole}</span>
          </h1>

          <p className="mt-3 text-slate-300/90 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Official HITMS {positionTitle} portal. The election automatically closes upon reaching the {maxVotes}-vote limit. 
            One verified student ID, one secure cryptographic vote synced live across all devices.
          </p>
        </div>

        {/* Winner Banner if Election Completed */}
        {isCompleted && winnerResult && (
          <div className="max-w-6xl mx-auto mb-10 p-8 sm:p-10 rounded-3xl bg-slate-900/60 border border-amber-400/35 shadow-2xl backdrop-blur-md text-center relative overflow-hidden">
            <div className="absolute top-4 right-6 opacity-10 text-7xl font-black italic select-none text-amber-400">
              WIN
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[10px] uppercase tracking-[0.2em] font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Election Complete — {totalVotes} / {maxVotes} Votes Reached</span>
            </div>

            {winnerResult.isTie ? (
              <div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Official Result: <span className="text-amber-400 italic">Historic Tie</span>
                </h2>
                <p className="mt-2 text-slate-300 text-sm max-w-xl mx-auto">
                  Both candidates received an equal share of votes. Both candidates will share council duties.
                </p>
              </div>
            ) : (
              <div>
                <p className="text-[10px] uppercase tracking-widest font-bold text-amber-400">Elected {positionRole}</p>
                <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-1">
                  🎉 {winnerResult.winnerCandidate?.name}
                </h2>
                <p className="mt-2 text-slate-300 text-sm">
                  Won with <strong className="text-sky-400 text-base">{winnerResult.winnerCandidate?.votes} Votes</strong> out of {totalVotes} total votes cast.
                </p>
              </div>
            )}

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                onClick={openWinnerModal}
                className="px-6 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold uppercase tracking-widest text-xs shadow-xl shadow-amber-500/20 hover:bg-amber-300 transition-colors flex items-center gap-2 cursor-pointer"
                id="hero-view-winner-btn"
              >
                <Trophy className="w-4 h-4" />
                <span>View Winner Announcement</span>
              </button>
            </div>
          </div>
        )}

        {/* Interactive Live Election Progress Card */}
        <div className="mt-6 max-w-6xl mx-auto bg-slate-900/60 border border-sky-400/15 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-md">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-sky-400/10">
            <div>
              <div className="flex items-center gap-2.5">
                <h3 className="font-bold text-white tracking-wide uppercase text-xs">Live Vote Tally</h3>
                <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase ${
                  isCompleted 
                    ? 'bg-amber-400/20 text-amber-300 border border-amber-400/35'
                    : isPaused
                      ? 'bg-amber-900/35 text-amber-300 border border-amber-500/35'
                      : 'bg-sky-500/20 text-sky-300 border border-sky-400/30'
                }`}>
                  {isCompleted ? 'COMPLETED' : isPaused ? 'PAUSED' : 'ACTIVE'}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1.5">Real-time Firebase Firestore multi-device count</p>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-black text-white font-mono">
                {totalVotes}
              </span>
              <span className="text-xl font-bold text-sky-400 font-mono">
                / {maxVotes}
              </span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold ml-1">
                Votes ({participationPercent}%)
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex justify-between text-xs font-semibold text-slate-400 mb-2">
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Progress to Election Cap</span>
              <span className="text-amber-400 font-bold text-xs">{remainingVotes} Remaining Votes</span>
            </div>

            <div className="w-full h-3.5 bg-[#060d1f]/80 rounded-full overflow-hidden p-0.5 border border-sky-400/20">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.55)] transition-all duration-500 ease-out"
                style={{ width: `${Math.max(progressPercent, totalVotes > 0 ? 3 : 0)}%` }}
              />
            </div>

            <div className="mt-3 flex justify-between text-[10px] text-slate-400 uppercase tracking-widest font-bold font-mono">
              <span>0 VOTES (START)</span>
              <span className="text-sky-300/80">{maxVotes} VOTE MAXIMUM</span>
            </div>
          </div>

          {/* Real-time Candidate Standings Preview (Clickable) */}
          <div className={`mt-8 pt-7 border-t border-sky-400/10 grid ${candidateGridClass} gap-5`}>
            {candidates.map((candidate, idx) => {
              const candPercent = totalVotes > 0 ? Math.round((candidate.votes / totalVotes) * 100) : 0;
              const handleCardAction = () => {
                if (isVotingOpen) {
                  onOpenVoteModal(candidate.id);
                } else {
                  onOpenManifestoModal(candidate.id);
                }
              };

              return (
                <div 
                  key={candidate.id}
                  role="button"
                  tabIndex={0}
                  onClick={handleCardAction}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardAction();
                    }
                  }}
                  className="group p-5 sm:p-6 rounded-2xl bg-[#060d1f]/65 border border-sky-400/15 hover:border-sky-400/50 hover:bg-slate-900/85 hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer shadow-lg hover:shadow-blue-500/10 focus:outline-none focus:ring-2 focus:ring-sky-400/50"
                  id={`hero-candidate-card-${candidate.id}`}
                >
                  <div className="flex items-center gap-4 min-w-0 flex-1">
                    {candidate.photoUrl ? (
                      <img 
                        src={candidate.photoUrl} 
                        alt={candidate.name}
                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover border border-sky-400/25 shrink-0 shadow-md"
                      />
                    ) : (
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-slate-800 border border-sky-400/20 flex items-center justify-center shrink-0">
                        <User className="w-7 h-7 text-slate-400" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2 py-0.5 rounded bg-amber-400/15 border border-amber-400/30 text-[10px] font-bold text-amber-300 uppercase tracking-widest shrink-0">
                          C-{String(idx + 1).padStart(2, '0')}
                        </span>
                        <h4 className="text-base font-bold text-white truncate group-hover:text-sky-300 transition-colors">
                          {candidate.name}
                        </h4>
                      </div>
                      <p className="text-xs text-slate-400 truncate mt-1">{candidate.track}</p>
                      <p className={`text-[11px] font-semibold mt-1.5 flex items-center gap-1 ${
                        isVotingOpen ? 'text-sky-400' : 'text-amber-400'
                      }`}>
                        <span>{isVotingOpen ? 'Click to Vote →' : 'View Manifesto →'}</span>
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0 pl-2">
                    <div className="text-2xl sm:text-3xl font-black text-white font-mono">{candidate.votes}</div>
                    <div className="text-[10px] text-sky-400 uppercase tracking-widest font-bold mt-0.5">{candPercent}% of votes</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action CTAs inside Card */}
          <div className="mt-8 pt-6 border-t border-sky-400/10 flex flex-wrap items-center justify-center gap-4">
            {isVotingOpen ? (
              <button
                onClick={() => onOpenVoteModal()}
                className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold uppercase tracking-widest text-xs shadow-xl shadow-blue-600/25 transition-all flex items-center gap-2 cursor-pointer"
                id="hero-cast-vote-cta"
              >
                <Vote className="w-4 h-4" />
                <span>Cast Your Vote Now</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            ) : isCompleted ? (
              <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400/10 border border-amber-400/25 text-amber-300 text-xs uppercase tracking-wider font-bold">
                <AlertCircle className="w-4 h-4 text-amber-400" />
                <span>Election Closed — Maximum {maxVotes} Votes Reached</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-900/30 border border-amber-500/35 text-amber-300 text-xs uppercase tracking-wider font-bold">
                <AlertCircle className="w-4 h-4 text-amber-400" />
                <span>Voting paused by Election Commissioner</span>
              </div>
            )}

            <button
              onClick={onOpenVerifyModal}
              className="px-6 py-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-widest border border-sky-400/20 hover:border-sky-400/40 transition-all flex items-center gap-2 cursor-pointer"
              id="hero-check-status-cta"
            >
              <ShieldCheck className="w-4 h-4 text-sky-400" />
              <span>Check Vote Status</span>
            </button>

            <button
              onClick={() => onOpenManifestoModal()}
              className="px-6 py-3.5 rounded-xl bg-transparent hover:bg-white/5 text-slate-300 hover:text-amber-300 font-bold text-xs uppercase tracking-widest border border-sky-400/15 hover:border-amber-400/35 transition-all flex items-center gap-2 cursor-pointer"
              id="hero-view-manifestos-cta"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Manifestos</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
