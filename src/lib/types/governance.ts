// Governance Types for VIDDHANA Platform

export type ProposalStatus = 'draft' | 'active' | 'passed' | 'rejected' | 'executed' | 'cancelled';
export type ProposalType = 'parameter' | 'treasury' | 'upgrade' | 'emergency' | 'community';
export type VoteOption = 'for' | 'against' | 'abstain';

export interface Proposal {
  id: string;
  title: string;
  description: string;
  summary: string;
  proposer: {
    address: string;
    name?: string;
    avatar?: string;
  };
  type: ProposalType;
  status: ProposalStatus;
  createdAt: Date;
  startDate: Date;
  endDate: Date;
  votesFor: number;
  votesAgainst: number;
  votesAbstain: number;
  totalVotes: number;
  quorum: number;
  quorumRequired: number;
  executionActions?: ProposalAction[];
  discussion: DiscussionComment[];
}

export interface ProposalAction {
  id: string;
  type: 'transfer' | 'parameterChange' | 'contractCall' | 'upgrade';
  target: string;
  value?: string;
  data?: string;
  description: string;
}

export interface Vote {
  id: string;
  proposalId: string;
  voter: string;
  voterName?: string;
  option: VoteOption;
  votingPower: number;
  timestamp: Date;
  reason?: string;
}

export interface DiscussionComment {
  id: string;
  proposalId: string;
  author: {
    address: string;
    name?: string;
    avatar?: string;
  };
  content: string;
  createdAt: Date;
  updatedAt?: Date;
  likes: number;
  replies: DiscussionComment[];
}

export interface GovernanceStats {
  totalProposals: number;
  activeProposals: number;
  passedProposals: number;
  rejectedProposals: number;
  totalVotingPower: number;
  userVotingPower: number;
  participationRate: number;
  averageTurnout: number;
}

export interface Delegation {
  id: string;
  delegator: string;
  delegate: string;
  delegateName?: string;
  votingPower: number;
  createdAt: Date;
  active: boolean;
}

export interface Delegate {
  address: string;
  name?: string;
  avatar?: string;
  bio?: string;
  votingPower: number;
  delegatorsCount: number;
  proposalsCreated: number;
  votesParticipated: number;
  participationRate: number;
}

export interface CreateProposalForm {
  title: string;
  summary: string;
  description: string;
  type: ProposalType;
  actions: ProposalAction[];
  discussionLink?: string;
}

export const PROPOSAL_TYPES: { value: ProposalType; label: string; description: string }[] = [
  {
    value: 'parameter',
    label: 'Parameter Change',
    description: 'Modify protocol parameters such as fees, thresholds, or limits',
  },
  {
    value: 'treasury',
    label: 'Treasury Allocation',
    description: 'Propose spending from the community treasury',
  },
  {
    value: 'upgrade',
    label: 'Protocol Upgrade',
    description: 'Upgrade smart contracts or system architecture',
  },
  {
    value: 'emergency',
    label: 'Emergency Action',
    description: 'Critical actions requiring immediate attention',
  },
  {
    value: 'community',
    label: 'Community Initiative',
    description: 'General community proposals and initiatives',
  },
];

export const VOTING_PERIOD_DAYS = 7;
export const QUORUM_PERCENTAGE = 10; // 10% of total voting power
export const MIN_STAKE_TO_PROPOSE = 250000; // Platinum tier required
