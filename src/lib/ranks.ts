
export type RankTier = {
  name: string;
  minXp: number;
  color: string;
  icon: string;
};

export const RANK_TIERS: RankTier[] = [
  { name: 'Bronze', minXp: 0, color: 'text-orange-600 bg-orange-100', icon: 'Trophy' },
  { name: 'Silver', minXp: 1000, color: 'text-slate-400 bg-slate-100', icon: 'Trophy' },
  { name: 'Gold', minXp: 5000, color: 'text-yellow-600 bg-yellow-100', icon: 'Trophy' },
  { name: 'Platinum', minXp: 15000, color: 'text-cyan-600 bg-cyan-100', icon: 'Shield' },
  { name: 'Diamond', minXp: 30000, color: 'text-blue-600 bg-blue-100', icon: 'Gem' },
  { name: 'Grandmaster', minXp: 50000, color: 'text-purple-600 bg-purple-100', icon: 'Crown' },
];

export const getRankForXp = (xp: number): RankTier => {
  return [...RANK_TIERS].reverse().find(tier => xp >= tier.minXp) || RANK_TIERS[0];
};

export const getNextRank = (xp: number): RankTier | null => {
  return RANK_TIERS.find(tier => tier.minXp > xp) || null;
};

export type LeaderboardEntry = {
  id: string;
  name: string;
  xp: number;
  level: number;
  avatar: string;
  isCurrentUser?: boolean;
};

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { id: '1', name: 'CodeWizard', xp: 54200, level: 842, avatar: 'https://picsum.photos/seed/1/100/100' },
  { id: '2', name: 'SyntaxSamurai', xp: 48900, level: 712, avatar: 'https://picsum.photos/seed/2/100/100' },
  { id: '3', name: 'Pythonista', xp: 42100, level: 650, avatar: 'https://picsum.photos/seed/3/100/100' },
  { id: '4', name: 'JavaJunky', xp: 38500, level: 590, avatar: 'https://picsum.photos/seed/4/100/100' },
  { id: '5', name: 'DebuggerDan', xp: 31000, level: 480, avatar: 'https://picsum.photos/seed/5/100/100' },
  { id: 'user', name: 'You (Quester)', xp: 0, level: 1, avatar: 'https://picsum.photos/seed/user/100/100', isCurrentUser: true },
  { id: '7', name: 'AlgorithmicAlice', xp: 22000, level: 310, avatar: 'https://picsum.photos/seed/6/100/100' },
  { id: '8', name: 'ByteMaster', xp: 18400, level: 245, avatar: 'https://picsum.photos/seed/7/100/100' },
];
