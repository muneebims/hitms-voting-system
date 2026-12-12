import React, { useState, useEffect } from 'react';
import { useElection } from '../context/ElectionContext';
import { Candidate } from '../types';
import { maskStudentId } from '../utils/validation';
import {
  playSelectSound,
  playSuccessChord,
  playErrorBuzz,
  playWinnerFanfare
} from '../utils/soundEffects';
import { 
  X, 
  Vote, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Printer, 
  Copy, 
  Check, 
  Info,
  Trophy,
  Loader2,
  User
} from 'lucide-react';

interface VoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCandidateId?: string;
  onViewWinner?: () => void;
}

export const VoteModal: React.FC<VoteModalProps> = ({
  isOpen,
  onClose,
  initialCandidateId,
  onViewWinner
}) => {
  const { 
    title,
    positionTitle,
    positionRole,
    candidates, 
    castVote, 
    totalVotes, 
    maxVotes,
    isCompleted, 
    isPaused, 
    lastVoteReceipt, 
    clearLastVoteReceipt 
  } = useElection();

  const [selectedCandidateId, setSelectedCandidateId] = useState<string>('');
  const [studentId, setStudentId] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [copiedReceipt, setCopiedReceipt] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Set initial candidate ONLY when the modal opens or initialCandidateId changes
  useEffect(() => {
    if (isOpen) {
      if (initialCandidateId) {
        setSelectedCandidateId(initialCandidateId);
      } else if (candidates.length > 0) {
        setSelectedCandidateId(candidates[0].id);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialCandidateId]);

  // Fallback if candidates finish loading slightly after the modal opens
  useEffect(() => {
    if (isOpen && !selectedCandidateId && candidates.length > 0) {
      setSelectedCandidateId(initialCandidateId || candidates[0].id);
    }
  }, [isOpen, candidates, initialCandidateId, selectedCandidateId]);

  // Reset local form state on open
  useEffect(() => {
    if (isOpen) {
      setErrorMessage('');
      setStudentId('');
      setCopiedReceipt(false);
      clearLastVoteReceipt();
    }
  }, [isOpen, clearLastVoteReceipt]);

  if (!isOpen) return null;

  const selectedCandidate = candidates.find(c => c.id === selectedCandidateId) || candidates[0];

  const handleIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 15);
    setStudentId(val);
    setErrorMessage('');
  };

  const handleSubmitVote = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (isCompleted || totalVotes >= maxVotes) {
      playErrorBuzz();
      setErrorMessage(`Election Closed — Maximum ${maxVotes} Votes Reached.`);
      return;
    }

    if (isPaused) {
      playErrorBuzz();
      setErrorMessage('Voting is currently paused by the Election Commissioner.');
      return;
    }

    if (!selectedCandidateId) {
      playErrorBuzz();
      setErrorMessage('Please select a candidate before casting your vote.');
      return;
    }

    setIsSubmitting(true);
    const result = await castVote(studentId, selectedCandidateId);
    setIsSubmitting(false);

    if (!result.success) {
      playErrorBuzz();
      setErrorMessage(result.message);
    } else {
      if (totalVotes + 1 >= maxVotes) {
        playWinnerFanfare();
      } else {
        playSuccessChord();
      }
      setErrorMessage('');
    }
  };

  const handleCopyReceipt = () => {
    if (lastVoteReceipt) {
      const text = `${title} Receipt\nPosition: ${positionRole}\nStudent ID: ${maskStudentId(lastVoteReceipt.studentId)}\nCandidate: ${lastVoteReceipt.candidateName}\nReceipt Code: ${lastVoteReceipt.receiptCode}\nTimestamp: ${lastVoteReceipt.timestamp}\nVote #${lastVoteReceipt.voteNumber} of ${maxVotes}`;
      navigator.clipboard.writeText(text).then(() => {
        playSuccessChord();
        setCopiedReceipt(true);
        setTimeout(() => setCopiedReceipt(false), 2500);
      });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060d1f]/85 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-xl bg-slate-900/90 border border-sky-400/20 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-sky-400/15 bg-[#060d1f]/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center border border-sky-400/25">
              <Vote className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                {lastVoteReceipt ? 'Digital Vote Receipt' : 'Cast Official Ballot'}
              </h3>
              <p className="text-[11px] text-slate-400">HITMS • {positionTitle} ({positionRole})</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            id="vote-modal-close-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
          
          {/* SUCCESS STATE: VOTE RECEIPT */}
          {lastVoteReceipt ? (
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-sky-500/10 text-sky-400 border border-sky-400/25 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-sky-500/10">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-white tracking-tight">Vote Successfully Recorded</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Your vote has been cryptographically recorded in the Firebase cloud ledger.
                </p>
                {lastVoteReceipt.voteNumber >= maxVotes && (
                  <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 text-amber-300 text-[10px] uppercase font-bold tracking-wider border border-amber-400/30">
                    <Trophy className="w-3.5 h-3.5 text-amber-400" />
                    <span>You cast the decisive {maxVotes}th vote! Election Completed.</span>
                  </div>
                )}
              </div>

              {/* Official Receipt Card */}
              <div className="p-6 rounded-2xl bg-[#060d1f]/80 border border-sky-400/15 font-mono text-xs space-y-3 relative overflow-hidden shadow-inner">
                <div className="flex justify-between items-center pb-3 border-b border-sky-400/15 text-[11px] text-slate-400">
                  <span className="font-bold text-amber-400 uppercase tracking-wider text-[10px]">HITMS E-Vote Verification</span>
                  <span className="text-white">#{lastVoteReceipt.voteNumber} / {maxVotes}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-400">Student ID (Masked):</span>
                  <span className="text-white font-bold">{maskStudentId(lastVoteReceipt.studentId)}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-400">Candidate Chosen:</span>
                  <span className="text-sky-400 font-bold">{lastVoteReceipt.candidateName}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-400">Timestamp:</span>
                  <span className="text-slate-300">{lastVoteReceipt.timestamp}</span>
                </div>

                <div className="flex justify-between pt-2 border-t border-sky-400/15">
                  <span className="text-slate-400">Receipt Hash:</span>
                  <span className="text-amber-400 font-bold tracking-wider">{lastVoteReceipt.receiptCode}</span>
                </div>
              </div>

              {/* Action Buttons for Receipt */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  data-no-sound
                  onClick={handleCopyReceipt}
                  className="flex-1 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors border border-sky-400/20 cursor-pointer"
                  id="receipt-copy-btn"
                >
                  {copiedReceipt ? <Check className="w-4 h-4 text-sky-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedReceipt ? 'Receipt Copied' : 'Copy Receipt Text'}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="py-3.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors border border-sky-400/20 cursor-pointer"
                  id="receipt-print-btn"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print</span>
                </button>

                {lastVoteReceipt.voteNumber >= maxVotes && onViewWinner ? (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onViewWinner();
                    }}
                    className="py-3.5 px-5 rounded-xl bg-amber-400 text-slate-950 font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-400/20 hover:bg-amber-300 cursor-pointer"
                    id="receipt-winner-view-btn"
                  >
                    <Trophy className="w-4 h-4" />
                    <span>View Winner</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onClose}
                    className="py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold uppercase tracking-widest text-xs transition-colors cursor-pointer"
                    id="receipt-done-btn"
                  >
                    Done
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* BALLOT FORM */
            <form onSubmit={handleSubmitVote} className="space-y-6">
              
              {/* Election limit info banner */}
              <div className="p-3.5 rounded-xl bg-[#060d1f]/70 border border-sky-400/15 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <Info className="w-4 h-4 text-sky-400 shrink-0" />
                  <span className="text-slate-400">Limit: <strong className="text-white">{maxVotes} Votes</strong></span>
                </div>
                <span className="font-mono font-bold text-amber-400">
                  {totalVotes} / {maxVotes} Cast
                </span>
              </div>

              {/* Step 1: Candidate Selection */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                  1. Select Candidate
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {candidates.map((cand: Candidate) => {
                    const isSelected = selectedCandidateId === cand.id;
                    return (
                      <button
                        type="button"
                        key={cand.id}
                        data-no-sound
                        onClick={() => {
                          if (selectedCandidateId !== cand.id) {
                            playSelectSound();
                          }
                          setSelectedCandidateId(cand.id);
                          setErrorMessage('');
                        }}
                        className={`p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                          isSelected
                            ? 'bg-sky-500/15 border-sky-400/60 shadow-md shadow-sky-500/15'
                            : 'bg-[#060d1f]/60 border-sky-400/15 hover:border-sky-400/35'
                        }`}
                        id={`vote-select-${cand.id}`}
                      >
                        {cand.photoUrl ? (
                          <img 
                            src={cand.photoUrl} 
                            alt={cand.name}
                            className="w-12 h-12 rounded-xl object-cover border border-sky-400/20 shrink-0"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-xl bg-slate-800 border border-sky-400/20 flex items-center justify-center shrink-0">
                            <User className="w-5 h-5 text-slate-400" />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h5 className="text-sm font-bold text-white truncate">{cand.name}</h5>
                            {isSelected && <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 ml-1" />}
                          </div>
                          <p className="text-[11px] text-slate-400 truncate">{cand.track}</p>
                          <p className="text-[10px] text-amber-400 font-mono mt-0.5">{cand.votes} votes</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Student ID Input with format validation */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label htmlFor="studentIdInput" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    2. Enter HITMS Student ID
                  </label>
                  <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">
                    <strong className="text-sky-400">4–15</strong> Alphanumeric
                  </span>
                </div>

                <div className="relative">
                  <input
                    id="studentIdInput"
                    type="text"
                    value={studentId}
                    onChange={handleIdChange}
                    placeholder="e.g. 24BSCS001 or 1384021"
                    maxLength={15}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#060d1f] border border-sky-400/20 focus:border-sky-400 focus:ring-1 focus:ring-sky-400 text-white font-mono text-base tracking-wider placeholder-slate-600 focus:outline-none transition-all uppercase"
                  />
                  <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500">
                    {studentId.length}/15 chars
                  </div>
                </div>

                <p className="mt-2 text-[11px] text-slate-500 leading-relaxed">
                  Example valid IDs: <span className="font-mono text-slate-300">24BSCS001</span>, <span className="font-mono text-slate-300">1384021</span>. Must be 4–15 alphanumeric characters.
                </p>
              </div>

              {/* Error Message Display */}
              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{errorMessage}</span>
                </div>
              )}

              {/* Privacy Guarantee Note */}
              <div className="p-3 rounded-xl bg-[#060d1f]/60 border border-sky-400/15 text-[11px] text-slate-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Secret Ballot: Your ID is verified only to prevent double voting. Receipts mask identity.</span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || isCompleted || isPaused}
                className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-xl transition-all cursor-pointer ${
                  isCompleted || isPaused
                    ? 'bg-white/5 text-slate-500 cursor-not-allowed border border-white/5'
                    : 'bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white shadow-blue-600/25 active:scale-[0.99]'
                }`}
                id="submit-vote-btn"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Recording in Firebase Ledger...</span>
                  </>
                ) : (
                  <>
                    <Vote className="w-4 h-4" />
                    <span>
                      {isCompleted 
                        ? 'Election Closed' 
                        : `Confirm Vote for ${selectedCandidate?.name || 'Candidate'}`
                      }
                    </span>
                  </>
                )}
              </button>

            </form>
          )}

        </div>
      </div>
    </div>
  );
};
