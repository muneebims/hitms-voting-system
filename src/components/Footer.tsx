import React, { useState } from 'react';
import { useElection } from '../context/ElectionContext';
import { validateStudentId } from '../utils/validation';
import { ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';

interface FooterProps {
  onOpenAdminModal: () => void;
  onOpenVerifyModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenAdminModal,
  onOpenVerifyModal
}) => {
  const { remainingVotes, maxVotes, isCompleted, verifyVoteStatus, title, positionRole } = useElection();
  const [quickId, setQuickId] = useState('');
  const [quickResult, setQuickResult] = useState<{ searched: boolean; found: boolean; message: string } | null>(null);

  const handleQuickVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickId.trim()) return;
    const validation = validateStudentId(quickId);
    if (!validation.isValid || !validation.cleanId) {
      setQuickResult({
        searched: true,
        found: false,
        message: 'Must be 4–15 alphanumeric chars (e.g. 24BSCS001)'
      });
      return;
    }
    const cleanId = validation.cleanId;
    const record = verifyVoteStatus(cleanId);
    if (record) {
      setQuickResult({
        searched: true,
        found: true,
        message: `Verified: Voted for ${record.candidateName.split(' ')[0]} (Receipt: ${record.receiptCode.substring(0, 14)}...)`
      });
    } else {
      setQuickResult({
        searched: true,
        found: false,
        message: `No vote recorded yet for ID ${cleanId}. Eligible to vote!`
      });
    }
  };

  return (
    <footer className="bg-[#060d1f]/90 border-t border-sky-400/15 text-slate-400 text-xs backdrop-blur-md">
      {/* Immersive Quick Verification Action Strip */}
      <div className="px-6 sm:px-12 py-6 bg-blue-950/30 border-b border-sky-400/10">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 max-w-7xl mx-auto">
          <form onSubmit={handleQuickVerify} className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-slate-400 shrink-0">
              Quick Verification
            </label>
            <div className="relative">
              <input 
                type="text" 
                value={quickId}
                maxLength={15}
                onChange={(e) => {
                  setQuickId(e.target.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 15));
                  if (quickResult) setQuickResult(null);
                }}
                placeholder="24BSCS001" 
                className="bg-[#060d1f] border border-sky-400/20 rounded px-3.5 py-1.5 text-xs font-mono text-white w-36 sm:w-44 focus:outline-none focus:border-sky-400 transition-colors"
                id="footer-quick-verify-input"
              />
            </div>
            <button
              type="submit"
              className="px-3.5 py-1.5 bg-blue-600/80 hover:bg-sky-400 hover:text-slate-950 text-white text-[10px] uppercase tracking-widest font-bold rounded transition-colors cursor-pointer"
              id="footer-quick-verify-btn"
            >
              Verify
            </button>
            <p className="text-[10px] text-slate-400 italic hidden sm:inline">
              * Alphanumeric HITMS ID (4–15 characters).
            </p>
          </form>

          {/* Quick Result Feedback */}
          {quickResult && (
            <div className={`text-xs px-3 py-1 rounded border flex items-center gap-2 ${
              quickResult.found 
                ? 'bg-sky-950/80 text-sky-300 border-sky-400/40' 
                : 'bg-slate-900 text-slate-300 border-sky-400/15'
            }`}>
              {quickResult.found ? <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" /> : <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
              <span>{quickResult.message}</span>
            </div>
          )}

          <div className="flex items-center gap-8 shrink-0">
            <div className="text-right">
              <p className="text-[9px] uppercase tracking-widest text-slate-500 mb-0.5 font-bold">Remaining Slots</p>
              <p className="text-sm font-black text-amber-400 tracking-wider">
                {isCompleted ? '0 VOTES (CLOSED)' : `${remainingVotes} VOTES LEFT`}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[9px] uppercase tracking-widest text-slate-500 mb-0.5 font-bold">System Status</p>
              <p className="text-sm font-black text-sky-400 uppercase tracking-wider">
                {isCompleted ? 'FINALIZED' : 'LIVE AUDIT'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-sky-400/10">
          <div className="flex items-center gap-3">
            <div 
              className="px-2.5 h-8 rounded-lg flex items-center justify-center font-bold border border-amber-400/40"
              style={{ background: 'linear-gradient(135deg, #2563eb, #38bdf8)' }}
            >
              <span className="font-black text-white text-[11px]">HITMS</span>
            </div>
            <div>
              <span className="font-bold text-white tracking-widest text-xs uppercase">{title}</span>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Autonomous Student Democratic Voting Platform</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-slate-400 text-[11px] uppercase tracking-wider font-bold">
            <a href="#candidates" className="hover:text-sky-400 transition-colors">Candidates</a>
            <a href="#developer-team" className="hover:text-sky-400 transition-colors">Dev Team</a>
            <a href="#rules" className="hover:text-sky-400 transition-colors">Rules</a>
            <a href="#about" className="hover:text-sky-400 transition-colors">About {positionRole === 'Class Representative' ? 'CR' : positionRole}</a>
            <a href="#contact" className="hover:text-sky-400 transition-colors">Helpdesk</a>
            <button onClick={onOpenVerifyModal} className="hover:text-sky-400 transition-colors cursor-pointer">
              Verify ID
            </button>
            <button onClick={onOpenAdminModal} className="hover:text-amber-400 transition-colors cursor-pointer">
              Admin Portal
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-slate-500 uppercase tracking-widest font-semibold">
          <p>© 2025 HITMS Voting System. Dynamic {maxVotes} Capacity via Firebase Cloud.</p>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
            <span>Cryptographic One-Student-One-Vote System</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
