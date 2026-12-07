export type UserRole = 'anak' | 'orangtua';

export type MascotMood = 'happy' | 'excited' | 'thinking' | 'celebrating' | 'encouraging';

export interface ChildProfile {
  id: string;
  name: string;
  age: number;
  avatarEmoji: string;
  xp: number;
  coins: number;
  streakDays: number;
  hearts: number;
  maxHearts: number;
  completedLessonIds: string[];
  dailyXpTarget: number;
}

export interface ParentProfile {
  id: string;
  name: string;
  email: string;
  weeklyReportReminder: boolean;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonExample {
  title: string;
  leftLabel: string;
  leftValue: string;
  leftTone: 'green' | 'orange' | 'blue' | 'coral' | 'yellow';
  rightLabel: string;
  rightValue: string;
  rightTone: 'green' | 'orange' | 'blue' | 'coral' | 'yellow';
  siKoinTip: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  subtitle: string;
  durationLabel: string;
  xpReward: number;
  coinReward: number;
  introText: string;
  keyTakeaway: string;
  visualExample: LessonExample;
  questions: QuizQuestion[];
}

export interface LearningModule {
  id: string;
  order: number;
  title: string;
  description: string;
  color: 'orange' | 'green' | 'blue' | 'yellow' | 'coral';
  badgeHint: string;
  lessons: Lesson[];
}

export interface DailyMission {
  id: string;
  title: string;
  description: string;
  target: number;
  progress: number;
  xpReward: number;
  coinReward: number;
  claimed: boolean;
  type: 'save_amount' | 'complete_challenge' | 'learn_needs_wants';
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  iconName: 'piggy' | 'wallet' | 'flame' | 'store' | 'shield' | 'compass';
  color: 'green' | 'orange' | 'yellow' | 'blue';
  unlocked: boolean;
  unlockedAt?: string;
  unlockHint: string;
}

export type TransactionType = 'income' | 'expense' | 'saving';
export type ExpenseNature = 'kebutuhan' | 'keinginan';

export interface Transaction {
  id: string;
  date: string; // ISO YYYY-MM-DD
  description: string;
  category: string;
  amount: number;
  type: TransactionType;
  needOrWant?: ExpenseNature;
  goalId?: string;
}

export interface SavingsGoal {
  id: string;
  title: string;
  emoji: string;
  targetAmount: number;
  currentAmount: number;
  createdAt: string;
}

export type ActivityCategory = 'lesson' | 'entrepreneur' | 'impulse' | 'dilemma' | 'finance' | 'badge';

export interface ActivityLog {
  id: string;
  timestamp: string; // ISO string
  category: ActivityCategory;
  title: string;
  detail: string;
  xpEarned?: number;
  coinsEarned?: number;
  amountRupiah?: number;
  readByParent: boolean;
}

export interface EntrepreneurRun {
  id: string;
  timestamp: string;
  businessId: string;
  businessName: string;
  capital: number;
  unitCost: number;
  unitsPrepared: number;
  sellingPrice: number;
  unitsSold: number;
  revenue: number;
  profit: number;
  explanation: string;
}

export interface ImpulseRun {
  id: string;
  timestamp: string;
  scenarioId: string;
  scenarioTitle: string;
  optionId: string;
  optionLabel: string;
  amountSpentOrSaved: number;
  isWiseChoice: boolean;
  savedToGoal: boolean;
  explanation: string;
}

export interface DilemmaRun {
  id: string;
  timestamp: string;
  scenarioId: string;
  scenarioTitle: string;
  pathSummary: string;
  bijakScore: number;
  xpEarned: number;
}

export interface WeeklyDayStats {
  day: string;
  xp: number;
  minutes: number;
  lessons: number;
}

export interface RewardCelebrationPayload {
  title: string;
  subtitle: string;
  xpEarned: number;
  coinsEarned: number;
  unlockedBadgeTitle?: string;
  bonusInfo?: string;
}

export interface AppState {
  activeRole: UserRole | null;
  child: ChildProfile;
  parent: ParentProfile;
  missions: DailyMission[];
  badges: Badge[];
  transactions: Transaction[];
  savingsGoals: SavingsGoal[];
  activities: ActivityLog[];
  entrepreneurHistory: EntrepreneurRun[];
  impulseHistory: ImpulseRun[];
  dilemmaHistory: DilemmaRun[];
  weeklyStats: WeeklyDayStats[];
  lastUpdated: string;
}
