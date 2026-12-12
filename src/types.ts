export const DEFAULT_MAX_VOTES = 100;
export const MAX_TOTAL_VOTES = 100; // Kept for backwards compatibility fallback

export interface PositionPreset {
  id: string;
  positionTitle: string;
  positionRole: string;
  defaultTitle: string;
}

export const POSITION_PRESETS: PositionPreset[] = [
  {
    id: 'cr',
    positionTitle: 'CR Voting',
    positionRole: 'Class Representative',
    defaultTitle: 'HITMS CR Voting'
  },
  {
    id: 'president',
    positionTitle: 'President Voting',
    positionRole: 'President',
    defaultTitle: 'HITMS President Voting'
  },
  {
    id: 'gs',
    positionTitle: 'General Secretary Voting',
    positionRole: 'General Secretary',
    defaultTitle: 'HITMS General Secretary Voting'
  },
  {
    id: 'vp',
    positionTitle: 'Vice President Voting',
    positionRole: 'Vice President',
    defaultTitle: 'HITMS Vice President Voting'
  }
];

export interface Candidate {
  id: string;
  name: string;
  rollNumber: string;
  track: string;
  batch: string;
  tagline: string;
  bio: string;
  photoUrl: string;
  votes: number;
  color: string;
  accentColor: string;
  manifestoPoints: string[];
  skills: string[];
  socialLinks?: {
    github?: string;
    linkedin?: string;
    email?: string;
  };
}

export interface VoteRecord {
  id: string;
  studentId: string;
  candidateId: string;
  candidateName: string;
  timestamp: string;
  receiptCode: string;
  voteNumber: number;
}

export type ElectionStatus = 'ACTIVE' | 'PAUSED' | 'COMPLETED';

export interface WinnerResult {
  isTie: boolean;
  winnerCandidate?: Candidate;
  candidates: Candidate[];
  totalVotes: number;
  maxVotes: number;
  voteDifference: number;
  completedAt: string;
}

export interface ElectionHistoryItem {
  id: string;
  electionId: string;
  title: string;
  positionTitle?: string;
  positionRole?: string;
  startedAt: string;
  completedAt: string;
  maxVotes: number;
  totalVotes: number;
  candidates: Candidate[];
  isTie: boolean;
  winnerName?: string;
  winnerVotes?: number;
}

export interface ElectionState {
  electionId: string;
  title: string;
  positionTitle: string;
  positionRole: string;
  version: number;
  candidates: Candidate[];
  voteRecords: VoteRecord[];
  votedStudentIds: string[];
  status: ElectionStatus;
  maxVotes: number;
  totalVotes: number;
  soundEnabled: boolean;
  startedAt: string;
  completedAt?: string;
  lastResetAt?: string;
}

export interface ProjectFeature {
  title: string;
  points: string[];
}

export interface DeployedProject {
  id: string;
  title: string;
  tagline: string;
  subtitle: string;
  description: string;
  badge: string;
  liveUrl: string;
  githubUrl?: string;
  imageUrl?: string;
  credit?: string;
  techStack: string[];
  features: ProjectFeature[];
}

export interface DeveloperProfile {
  id: string;
  name: string;
  studentId: string;
  program: string;
  role: string;
  tagline?: string;
  bio?: string;
  location?: string;
  email?: string;
  photoUrl: string;
  githubUrl?: string;
  linkedinUrl?: string;
  skills?: string[];
}

