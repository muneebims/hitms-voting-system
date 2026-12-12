import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { useElection } from '../context/ElectionContext';
import { 
  Trophy, 
  X, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Crown,
  User
} from 'lucide-react';

interface WinnerCelebrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WinnerCelebrationModal: React.FC<WinnerCelebrationModalProps> = ({
  isOpen,
  onClose
}) => {
  const { 
    title,
    positionTitle,
    positionRole,
    winnerResult, 
    candidates, 
    totalVotes, 
    maxVotes,
    soundEnabled, 
    toggleSound, 
    playWinnerSound 
  } = useElection();

  // Launch confetti on mount when opened
  useEffect(() => {
    if (isOpen) {
      // Multi-stage confetti celebration
      try {
        const count = 200;
        const defaults = {
          origin: { y: 0.7 }
        };

        function fire(particleRatio: number, opts: confetti.Options) {
          confetti({
            ...defaults,
            ...opts,
            particleCount: Math.floor(count * particleRatio)
          });
        }

        fire(0.25, {
          spread: 26,
          startVelocity: 55,
          colors: ['#38BDF8', '#F59E0B', '#2563EB', '#FFFFFF']
        });
        fire(0.2, {
          spread: 60,
          colors: ['#38BDF8', '#FBBF24', '#2563EB']
        });
        fire(0.35, {
          spread: 100,
          decay: 0.91,
          scalar: 0.8
        });
        fire(0.1, {
          spread: 120,
          startVelocity: 25,
          decay: 0.92,
          colors: ['#F59E0B', '#38BDF8', '#1D4ED8']
        });
        fire(0.1, {
          spread: 120,
          startVelocity: 45
        });
      } catch (err) {
        // Confetti fallback
      }
    }
  }, [isOpen]);

  if (!isOpen || !winnerResult) return null;

  const { isTie, winnerCandidate } = winnerResult;
  const sortedCandidates = winnerResult.candidates || candidates;
  const barColors = ['#38BDF8', '#3B82F6', '#F59E0B', '#EC4899', '#8B5CF6', '#14B8A6'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060d1f]/90 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl bg-slate-900/90 border border-amber-400/35 rounded-3xl shadow-2xl overflow-hidden text-center p-6 sm:p-10 backdrop-blur-xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Glow ambient */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/15 blur-3xl pointer-events-none rounded-full" />

        {/* Top Controls */}
        <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
          <button
            onClick={playWinnerSound}
            title="Replay Celebration Fanfare"
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-amber-400 border border-sky-400/20 transition-colors cursor-pointer"
            id="winner-replay-sound-btn"
          >
            <Sparkles className="w-4 h-4" />
          </button>

          <button
            onClick={toggleSound}
            title={soundEnabled ? "Mute Sound" : "Enable Sound"}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 border border-sky-400/20 transition-colors cursor-pointer"
            id="winner-sound-toggle-btn"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-sky-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 border border-sky-400/20 transition-colors cursor-pointer"
            id="winner-modal-close-btn"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-amber-400/15 border border-amber-400/30 rounded-full mb-4 text-[10px] uppercase font-bold text-amber-300 tracking-[0.2em]">
          <Trophy className="w-3.5 h-3.5 text-amber-400" />
          <span>Election Complete</span>
        </div>

        {/* RESULTS SECTION */}
        {isTie ? (
          /* TIE RESULT VIEW */
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white">
                Final Result: <span className="font-bold text-amber-400 italic">Historic Tie</span>
              </h2>
              <p className="mt-2 text-slate-400 text-sm max-w-lg mx-auto">
                Both candidates have received an identical number of votes.
              </p>
            </div>

            {/* Tie Candidates Display */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              {candidates.map((cand) => (
                <div key={cand.id} className="p-5 rounded-2xl bg-[#060d1f]/70 border border-sky-400/20 flex items-center gap-4">
                  {cand.photoUrl ? (
                    <img src={cand.photoUrl} alt={cand.name} className="w-16 h-16 rounded-xl object-cover border border-sky-400/25" />
                  ) : (
                    <div className="w-16 h-16 rounded-xl bg-slate-800 border border-sky-400/25 flex items-center justify-center shrink-0">
                      <User className="w-7 h-7 text-slate-500" />
                    </div>
                  )}
                  <div>
                    <h4 className="text-base font-bold text-white">{cand.name}</h4>
                    <p className="text-xs text-slate-400">{cand.track}</p>
                    <div className="text-lg font-bold text-amber-400 font-mono mt-1">
                      {cand.votes} Votes ({totalVotes > 0 ? Math.round((cand.votes / totalVotes) * 100) : 0}%)
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-[#060d1f]/70 border border-sky-400/15 text-xs text-slate-400">
              Total Votes: <strong className="text-sky-400 font-mono">{totalVotes} / {maxVotes}</strong> (100% Student Participation Reached).
            </div>
          </div>
        ) : (
          /* CLEAR WINNER VIEW */
          <div className="space-y-6">
            <div className="relative inline-block mx-auto mt-2">
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 mx-auto">
                {winnerCandidate?.photoUrl ? (
                  <img 
                    src={winnerCandidate.photoUrl} 
                    alt={winnerCandidate.name}
                    className="w-full h-full rounded-3xl object-cover border-2 border-amber-400 shadow-2xl shadow-amber-500/20 ring-4 ring-amber-400/20"
                  />
                ) : (
                  <div className="w-full h-full rounded-3xl bg-slate-800 border-2 border-amber-400 shadow-2xl shadow-amber-500/20 ring-4 ring-amber-400/20 flex items-center justify-center">
                    <User className="w-14 h-14 text-slate-500" />
                  </div>
                )}
                <div className="absolute -top-3 -right-2 w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg shadow-amber-400/40 rotate-12">
                  <Crown className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">
                Elected {positionRole}
              </p>
              <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight mt-1">
                <span className="font-bold text-white">{winnerCandidate?.name}</span>
              </h2>
              <p className="text-xs font-mono text-slate-400 mt-1">
                {winnerCandidate?.track} • {positionTitle}
              </p>
            </div>

            {/* Vote Stat Box */}
            <div className="max-w-md mx-auto p-4 rounded-2xl bg-[#060d1f]/70 border border-sky-400/15 grid grid-cols-2 gap-4">
              <div className="text-center p-3 rounded-xl bg-[#060d1f]/80 border border-sky-400/15">
                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Winner Votes</div>
                <div className="text-2xl sm:text-3xl font-bold text-sky-400 font-mono mt-0.5">
                  {winnerCandidate?.votes}
                </div>
                <div className="text-[10px] text-slate-400">
                  {Math.round(((winnerCandidate?.votes || 0) / (maxVotes || 1)) * 100)}% of total
                </div>
              </div>

              <div className="text-center p-3 rounded-xl bg-[#060d1f]/80 border border-sky-400/15">
                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Total Cast</div>
                <div className="text-2xl sm:text-3xl font-bold text-white font-mono mt-0.5">
                  {totalVotes} / {maxVotes}
                </div>
                <div className="text-[10px] text-amber-400 uppercase tracking-wider font-mono">
                  100% Target Reached
                </div>
              </div>
            </div>

            {/* Complete Breakdown Bar */}
            <div className="max-w-md mx-auto space-y-2 text-left">
              <div className="flex flex-wrap justify-between gap-2 text-xs font-mono text-slate-400">
                {sortedCandidates.map((cand, idx) => (
                  <span key={cand.id}>
                    {cand.name}:{' '}
                    <strong style={{ color: cand.accentColor || barColors[idx % barColors.length] }}>
                      {cand.votes} votes
                    </strong>
                  </span>
                ))}
              </div>
              <div className="w-full h-2.5 bg-[#060d1f] rounded-full overflow-hidden flex border border-sky-400/20">
                {sortedCandidates.map((cand, idx) => (
                  <div
                    key={cand.id}
                    className="h-full transition-all duration-1000"
                    style={{
                      width: `${Math.round(((cand.votes || 0) / (maxVotes || 1)) * 100)}%`,
                      backgroundColor: cand.accentColor || barColors[idx % barColors.length]
                    }}
                  />
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-400">
              Congratulations to <strong className="text-white">{winnerCandidate?.name}</strong> on being elected {positionRole} for {title}!
            </p>
          </div>
        )}

        {/* Bottom Actions */}
        <div className="mt-8 pt-6 border-t border-sky-400/15 flex items-center justify-center gap-3">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold uppercase tracking-widest text-xs shadow-xl shadow-blue-600/25 transition-all cursor-pointer"
            id="winner-close-results-btn"
          >
            View Dashboard & Results
          </button>
        </div>

      </div>
    </div>
  );
};
