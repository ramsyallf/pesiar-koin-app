'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  ActivityLog,
  AppState,
  DilemmaRun,
  EntrepreneurRun,
  ExpenseNature,
  ImpulseRun,
  RewardCelebrationPayload,
  TransactionType,
  UserRole,
} from '@/types';
import { INITIAL_STATE } from '@/data/initialState';
import { computeFinancialSummary, formatRupiah } from '@/lib/format';

const STORAGE_KEY = 'pesiar_koin_mvp_v1';

function todayISODate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function nowISOTimestamp(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  return `${y}-${m}-${d}T${hh}:${mm}:${ss}`;
}

function uid(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function evaluateBadgesAndMissions(
  draft: AppState,
  opts: { savedDelta?: number; completedChallenge?: boolean; learnedNeeds?: boolean } = {},
): { nextState: AppState; newlyUnlockedBadgeTitle?: string } {
  let newlyUnlockedBadgeTitle: string | undefined;
  const missions = draft.missions.map((m) => {
    if (m.type === 'save_amount' && opts.savedDelta && opts.savedDelta > 0) {
      return { ...m, progress: Math.min(m.target, m.progress + opts.savedDelta) };
    }
    if (m.type === 'complete_challenge' && opts.completedChallenge) {
      return { ...m, progress: m.target };
    }
    if (m.type === 'learn_needs_wants' && opts.learnedNeeds) {
      return { ...m, progress: m.target };
    }
    return m;
  });

  const hasProfitableBiz = draft.entrepreneurHistory.some((r) => r.profit > 0);
  const hasDecisionLab = draft.impulseHistory.length > 0 || draft.dilemmaHistory.length > 0;
  const isExplorerMaster = draft.child.xp >= 1000 || draft.child.completedLessonIds.length >= 10;

  const extraActivities: ActivityLog[] = [];
  const badges = draft.badges.map((b) => {
    if (b.unlocked) return b;
    let shouldUnlock = false;
    if (b.id === 'badge-pengusaha' && hasProfitableBiz) shouldUnlock = true;
    if (b.id === 'badge-keputusan' && hasDecisionLab) shouldUnlock = true;
    if (b.id === 'badge-petualang' && isExplorerMaster) shouldUnlock = true;

    if (shouldUnlock) {
      newlyUnlockedBadgeTitle = b.title;
      extraActivities.push({
        id: uid('act-badge'),
        timestamp: nowISOTimestamp(),
        category: 'badge',
        title: `Membuka Lencana Baru: ${b.title}`,
        detail: b.description,
        readByParent: false,
      });
      return { ...b, unlocked: true, unlockedAt: todayISODate() };
    }
    return b;
  });

  return {
    nextState: {
      ...draft,
      missions,
      badges,
      activities: [...extraActivities, ...draft.activities],
    },
    newlyUnlockedBadgeTitle,
  };
}

function addWeeklyXp(
  weeklyStats: AppState['weeklyStats'],
  xpDelta: number,
  minutesDelta: number,
  lessonsDelta: number,
): AppState['weeklyStats'] {
  const next = [...weeklyStats];
  const lastIdx = next.length - 1;
  if (lastIdx >= 0) {
    next[lastIdx] = {
      ...next[lastIdx],
      xp: next[lastIdx].xp + xpDelta,
      minutes: next[lastIdx].minutes + minutesDelta,
      lessons: next[lastIdx].lessons + lessonsDelta,
    };
  }
  return next;
}

interface AppContextValue {
  state: AppState;
  isHydrated: boolean;
  celebration: RewardCelebrationPayload | null;
  dismissCelebration: () => void;
  loginDemo: (role: UserRole) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  resetDemoData: () => void;
  completeLesson: (params: {
    lessonId: string;
    lessonTitle: string;
    xpReward: number;
    coinReward: number;
    correctCount: number;
    totalCount: number;
  }) => void;
  loseHeart: () => void;
  refillHearts: () => void;
  claimDailyMission: (missionId: string) => void;
  recordEntrepreneurRun: (run: Omit<EntrepreneurRun, 'id' | 'timestamp'> & { xpEarned: number; coinsEarned: number }) => void;
  recordImpulseDecision: (params: {
    scenarioId: string;
    scenarioTitle: string;
    optionId: string;
    optionLabel: string;
    amountSpentOrSaved: number;
    isWiseChoice: boolean;
    savedContribution: number;
    explanation: string;
    xpEarned: number;
    coinsEarned: number;
    depositSavedToGoal: boolean;
  }) => void;
  recordDilemmaCompletion: (params: {
    scenarioId: string;
    scenarioTitle: string;
    pathSummary: string;
    bijakScore: number;
    tabunganDelta: number;
    xpEarned: number;
    coinsEarned: number;
  }) => void;
  addTransaction: (params: {
    description: string;
    category: string;
    amount: number;
    type: TransactionType;
    needOrWant?: ExpenseNature;
    goalId?: string;
  }) => { ok: boolean; error?: string };
  depositToGoal: (goalId: string, amount: number, fromVirtualBalance: boolean) => { ok: boolean; error?: string };
  createSavingsGoal: (title: string, targetAmount: number, emoji: string) => void;
  sendParentAllowance: (amount: number, note: string) => void;
  addParentGoalBonus: (goalId: string, amount: number) => void;
  updateParentSettings: (updates: {
    childName?: string;
    childAge?: number;
    dailyXpTarget?: number;
    weeklyReportReminder?: boolean;
  }) => void;
  markNotificationsRead: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(INITIAL_STATE);
  const [isHydrated, setIsHydrated] = useState(false);
  const [celebration, setCelebration] = useState<RewardCelebrationPayload | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<AppState>;
          if (parsed && parsed.child && parsed.transactions) {
            setState({
              ...INITIAL_STATE,
              ...parsed,
            });
          }
        }
      } catch {
        // Fallback safely to INITIAL_STATE
      } finally {
        setIsHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state, isHydrated]);

  const dismissCelebration = useCallback(() => setCelebration(null), []);

  const loginDemo = useCallback((role: UserRole) => {
    setState((prev) => ({
      ...prev,
      activeRole: role,
      lastUpdated: nowISOTimestamp(),
    }));
  }, []);

  const logout = useCallback(() => {
    setState((prev) => ({
      ...prev,
      activeRole: null,
    }));
  }, []);

  const switchRole = useCallback((role: UserRole) => {
    setState((prev) => ({
      ...prev,
      activeRole: role,
      lastUpdated: nowISOTimestamp(),
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    const fresh: AppState = {
      ...INITIAL_STATE,
      lastUpdated: nowISOTimestamp(),
    };
    setState(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
  }, []);

  const completeLesson: AppContextValue['completeLesson'] = useCallback(
    ({ lessonId, lessonTitle, xpReward, coinReward, correctCount, totalCount }) => {
      let badgeUnlocked: string | undefined;
      let earnedXp = xpReward;
      let earnedCoins = coinReward;

      setState((prev) => {
        const alreadyCompleted = prev.child.completedLessonIds.includes(lessonId);
        earnedXp = alreadyCompleted ? Math.round(xpReward * 0.4) : xpReward;
        earnedCoins = alreadyCompleted ? Math.round(coinReward * 0.5) : coinReward;

        const completedLessonIds = alreadyCompleted
          ? prev.child.completedLessonIds
          : [...prev.child.completedLessonIds, lessonId];

        const activity: ActivityLog = {
          id: uid('act-lesson'),
          timestamp: nowISOTimestamp(),
          category: 'lesson',
          title: `${alreadyCompleted ? 'Mengulang' : 'Menyelesaikan'} Pelajaran: ${lessonTitle}`,
          detail: `Skor kuis ${correctCount}/${totalCount} benar · +${earnedXp} XP & +${earnedCoins} Koin.`,
          xpEarned: earnedXp,
          coinsEarned: earnedCoins,
          readByParent: false,
        };

        const draft: AppState = {
          ...prev,
          child: {
            ...prev.child,
            xp: prev.child.xp + earnedXp,
            coins: prev.child.coins + earnedCoins,
            completedLessonIds,
          },
          weeklyStats: addWeeklyXp(prev.weeklyStats, earnedXp, 4, alreadyCompleted ? 0 : 1),
          activities: [activity, ...prev.activities],
          lastUpdated: nowISOTimestamp(),
        };

        const evaluated = evaluateBadgesAndMissions(draft, {
          completedChallenge: true,
          learnedNeeds: lessonId.startsWith('m2'),
        });
        badgeUnlocked = evaluated.newlyUnlockedBadgeTitle;
        return evaluated.nextState;
      });

      setCelebration({
        title: 'Pelajaran Tuntas!',
        subtitle: `Hebat! Kamu menyelesaikan "${lessonTitle}" dengan skor ${correctCount}/${totalCount}.`,
        xpEarned: earnedXp,
        coinsEarned: earnedCoins,
        unlockedBadgeTitle: badgeUnlocked,
      });
    },
    [],
  );

  const loseHeart = useCallback(() => {
    setState((prev) => ({
      ...prev,
      child: {
        ...prev.child,
        hearts: Math.max(1, prev.child.hearts - 1),
      },
    }));
  }, []);

  const refillHearts = useCallback(() => {
    setState((prev) => ({
      ...prev,
      child: {
        ...prev.child,
        hearts: prev.child.maxHearts,
      },
    }));
  }, []);

  const claimDailyMission = useCallback((missionId: string) => {
    let claimedTitle = '';
    let xp = 0;
    let coins = 0;
    let badgeUnlocked: string | undefined;

    setState((prev) => {
      const target = prev.missions.find((m) => m.id === missionId);
      if (!target || target.claimed || target.progress < target.target) return prev;
      claimedTitle = target.title;
      xp = target.xpReward;
      coins = target.coinReward;

      const draft: AppState = {
        ...prev,
        child: {
          ...prev.child,
          xp: prev.child.xp + xp,
          coins: prev.child.coins + coins,
        },
        missions: prev.missions.map((m) => (m.id === missionId ? { ...m, claimed: true } : m)),
        weeklyStats: addWeeklyXp(prev.weeklyStats, xp, 2, 0),
        activities: [
          {
            id: uid('act-mis'),
            timestamp: nowISOTimestamp(),
            category: 'lesson',
            title: `Klaim Misi Harian: ${target.title}`,
            detail: `Berhasil menyelesaikan misi harian dan meraih +${xp} XP & +${coins} Koin.`,
            xpEarned: xp,
            coinsEarned: coins,
            readByParent: false,
          },
          ...prev.activities,
        ],
        lastUpdated: nowISOTimestamp(),
      };

      const evaluated = evaluateBadgesAndMissions(draft);
      badgeUnlocked = evaluated.newlyUnlockedBadgeTitle;
      return evaluated.nextState;
    });

    if (claimedTitle) {
      setCelebration({
        title: 'Misi Harian Selesai!',
        subtitle: claimedTitle,
        xpEarned: xp,
        coinsEarned: coins,
        unlockedBadgeTitle: badgeUnlocked,
      });
    }
  }, []);

  const recordEntrepreneurRun: AppContextValue['recordEntrepreneurRun'] = useCallback((run) => {
    let badgeUnlocked: string | undefined;
    const isProfit = run.profit > 0;

    setState((prev) => {
      const entry: EntrepreneurRun = {
        id: uid('ent'),
        timestamp: nowISOTimestamp(),
        businessId: run.businessId,
        businessName: run.businessName,
        capital: run.capital,
        unitCost: run.unitCost,
        unitsPrepared: run.unitsPrepared,
        sellingPrice: run.sellingPrice,
        unitsSold: run.unitsSold,
        revenue: run.revenue,
        profit: run.profit,
        explanation: run.explanation,
      };

      const newTransactions = [...prev.transactions];
      if (run.profit > 0) {
        newTransactions.unshift({
          id: uid('tx-ent'),
          date: todayISODate(),
          description: `Laba Simulasi Usaha: ${run.businessName}`,
          category: 'Wirausaha',
          amount: run.profit,
          type: 'income',
        });
      }

      const activity: ActivityLog = {
        id: uid('act-ent'),
        timestamp: nowISOTimestamp(),
        category: 'entrepreneur',
        title: `Mini Entrepreneur Lab: ${run.businessName}`,
        detail: `Modal ${formatRupiah(run.capital)}, Pendapatan ${formatRupiah(run.revenue)}, ${
          run.profit >= 0 ? `Untung +${formatRupiah(run.profit)}` : `Rugi ${formatRupiah(run.profit)}`
        } (${run.unitsSold}/${run.unitsPrepared} terjual).`,
        xpEarned: run.xpEarned,
        coinsEarned: run.coinsEarned,
        amountRupiah: run.profit,
        readByParent: false,
      };

      const draft: AppState = {
        ...prev,
        child: {
          ...prev.child,
          xp: prev.child.xp + run.xpEarned,
          coins: prev.child.coins + run.coinsEarned,
        },
        transactions: newTransactions,
        entrepreneurHistory: [entry, ...prev.entrepreneurHistory],
        weeklyStats: addWeeklyXp(prev.weeklyStats, run.xpEarned, 6, 0),
        activities: [activity, ...prev.activities],
        lastUpdated: nowISOTimestamp(),
      };

      const evaluated = evaluateBadgesAndMissions(draft, { completedChallenge: true });
      badgeUnlocked = evaluated.newlyUnlockedBadgeTitle;
      return evaluated.nextState;
    });

    setCelebration({
      title: isProfit ? 'Usaha Berhasil Meraih Laba!' : 'Simulasi Usaha Selesai!',
      subtitle: isProfit
        ? `Laba bersih +${formatRupiah(run.profit)} ditambahkan ke saldo virtualmu!`
        : 'Kamu belajar menghitung harga jual dan modal agar usaha berikutnya lebih untung.',
      xpEarned: run.xpEarned,
      coinsEarned: run.coinsEarned,
      unlockedBadgeTitle: badgeUnlocked,
      bonusInfo: isProfit ? `+${formatRupiah(run.profit)} Saldo Virtual` : undefined,
    });
  }, []);

  const recordImpulseDecision: AppContextValue['recordImpulseDecision'] = useCallback((params) => {
    let badgeUnlocked: string | undefined;

    setState((prev) => {
      const entry: ImpulseRun = {
        id: uid('imp'),
        timestamp: nowISOTimestamp(),
        scenarioId: params.scenarioId,
        scenarioTitle: params.scenarioTitle,
        optionId: params.optionId,
        optionLabel: params.optionLabel,
        amountSpentOrSaved: params.amountSpentOrSaved,
        isWiseChoice: params.isWiseChoice,
        savedToGoal: params.depositSavedToGoal,
        explanation: params.explanation,
      };

      const newTransactions = [...prev.transactions];
      const newGoals = [...prev.savingsGoals];
      let savedAmount = 0;

      if (params.depositSavedToGoal && params.savedContribution > 0 && newGoals.length > 0) {
        savedAmount = params.savedContribution;
        newGoals[0] = {
          ...newGoals[0],
          currentAmount: newGoals[0].currentAmount + savedAmount,
        };
        // Credit bonus pocket money from scenario then allocate to saving so virtual balance remains accurate
        newTransactions.unshift(
          {
            id: uid('tx-imp-sav'),
            date: todayISODate(),
            description: `Tabungan dari Impulse Lab (${params.optionLabel})`,
            category: 'Tabungan',
            amount: savedAmount,
            type: 'saving',
            goalId: newGoals[0].id,
          },
          {
            id: uid('tx-imp-inc'),
            date: todayISODate(),
            description: `Simulasi Uang Saku: ${params.scenarioTitle}`,
            category: 'Simulasi',
            amount: savedAmount,
            type: 'income',
          },
        );
      }

      const activity: ActivityLog = {
        id: uid('act-imp'),
        timestamp: nowISOTimestamp(),
        category: 'impulse',
        title: `Impulse Control Lab: Memilih ${params.optionLabel}`,
        detail: `${params.scenarioTitle} · ${
          params.isWiseChoice ? 'Keputusan Bijak (Prioritas/Tabungan)' : 'Keputusan Keinginan (Evaluasi)'
        }${savedAmount > 0 ? ` · Menabung +${formatRupiah(savedAmount)}` : ''}.`,
        xpEarned: params.xpEarned,
        coinsEarned: params.coinsEarned,
        amountRupiah: savedAmount || params.amountSpentOrSaved,
        readByParent: false,
      };

      const draft: AppState = {
        ...prev,
        child: {
          ...prev.child,
          xp: prev.child.xp + params.xpEarned,
          coins: prev.child.coins + params.coinsEarned,
        },
        transactions: newTransactions,
        savingsGoals: newGoals,
        impulseHistory: [entry, ...prev.impulseHistory],
        weeklyStats: addWeeklyXp(prev.weeklyStats, params.xpEarned, 5, 0),
        activities: [activity, ...prev.activities],
        lastUpdated: nowISOTimestamp(),
      };

      const evaluated = evaluateBadgesAndMissions(draft, {
        completedChallenge: true,
        savedDelta: savedAmount,
        learnedNeeds: true,
      });
      badgeUnlocked = evaluated.newlyUnlockedBadgeTitle;
      return evaluated.nextState;
    });

    setCelebration({
      title: params.isWiseChoice ? 'Pengendalian Diri Hebat!' : 'Refleksi Keuangan Selesai!',
      subtitle: params.isWiseChoice
        ? `Pilihan "${params.optionLabel}" membantu menjaga rencana tabunganmu.`
        : `Kamu belajar dampak pilihan "${params.optionLabel}" terhadap target tabungan.`,
      xpEarned: params.xpEarned,
      coinsEarned: params.coinsEarned,
      unlockedBadgeTitle: badgeUnlocked,
      bonusInfo:
        params.depositSavedToGoal && params.savedContribution > 0
          ? `+${formatRupiah(params.savedContribution)} masuk Target Tabungan!`
          : undefined,
    });
  }, []);

  const recordDilemmaCompletion: AppContextValue['recordDilemmaCompletion'] = useCallback((params) => {
    let badgeUnlocked: string | undefined;

    setState((prev) => {
      const entry: DilemmaRun = {
        id: uid('dil'),
        timestamp: nowISOTimestamp(),
        scenarioId: params.scenarioId,
        scenarioTitle: params.scenarioTitle,
        pathSummary: params.pathSummary,
        bijakScore: params.bijakScore,
        xpEarned: params.xpEarned,
      };

      const activity: ActivityLog = {
        id: uid('act-dil'),
        timestamp: nowISOTimestamp(),
        category: 'dilemma',
        title: `Money Dilemma Lab: ${params.scenarioTitle}`,
        detail: `${params.pathSummary} · Skor Bijak: ${params.bijakScore}/100.`,
        xpEarned: params.xpEarned,
        coinsEarned: params.coinsEarned,
        readByParent: false,
      };

      const draft: AppState = {
        ...prev,
        child: {
          ...prev.child,
          xp: prev.child.xp + params.xpEarned,
          coins: prev.child.coins + params.coinsEarned,
        },
        dilemmaHistory: [entry, ...prev.dilemmaHistory],
        weeklyStats: addWeeklyXp(prev.weeklyStats, params.xpEarned, 5, 0),
        activities: [activity, ...prev.activities],
        lastUpdated: nowISOTimestamp(),
      };

      const evaluated = evaluateBadgesAndMissions(draft, {
        completedChallenge: true,
        learnedNeeds: true,
      });
      badgeUnlocked = evaluated.newlyUnlockedBadgeTitle;
      return evaluated.nextState;
    });

    setCelebration({
      title: 'Dilema Keuangan Terselesaikan!',
      subtitle: `Skor Kebijaksanaan: ${params.bijakScore}/100 pada skenario "${params.scenarioTitle}".`,
      xpEarned: params.xpEarned,
      coinsEarned: params.coinsEarned,
      unlockedBadgeTitle: badgeUnlocked,
    });
  }, []);

  const addTransaction: AppContextValue['addTransaction'] = useCallback((params) => {
    if (params.amount <= 0) {
      return { ok: false, error: 'Nominal harus lebih dari Rp0.' };
    }

    let result: { ok: boolean; error?: string } = { ok: true };
    let badgeUnlocked: string | undefined;

    setState((prev) => {
      const summary = computeFinancialSummary(prev.transactions);
      if (params.type === 'expense' && params.amount > summary.virtualBalance) {
        result = {
          ok: false,
          error: `Saldo virtual tidak cukup (tersedia ${formatRupiah(summary.virtualBalance)}).`,
        };
        return prev;
      }

      const tx = {
        id: uid('tx'),
        date: todayISODate(),
        description: params.description.trim(),
        category: params.category,
        amount: params.amount,
        type: params.type,
        needOrWant: params.needOrWant,
        goalId: params.goalId,
      };

      const xpBonus = params.type === 'saving' ? 20 : 10;
      const coinBonus = params.type === 'saving' ? 10 : 5;

      const labelMap: Record<TransactionType, string> = {
        income: 'Mencatat Pemasukan',
        expense: 'Mencatat Pengeluaran',
        saving: 'Menambah Tabungan',
      };

      const activity: ActivityLog = {
        id: uid('act-fin'),
        timestamp: nowISOTimestamp(),
        category: 'finance',
        title: `${labelMap[params.type]}: ${tx.description}`,
        detail: `${tx.category}${
          tx.needOrWant ? ` (${tx.needOrWant === 'kebutuhan' ? 'Kebutuhan' : 'Keinginan'})` : ''
        } · ${formatRupiah(tx.amount)}.`,
        xpEarned: xpBonus,
        coinsEarned: coinBonus,
        amountRupiah: tx.amount,
        readByParent: false,
      };

      const draft: AppState = {
        ...prev,
        child: {
          ...prev.child,
          xp: prev.child.xp + xpBonus,
          coins: prev.child.coins + coinBonus,
        },
        transactions: [tx, ...prev.transactions],
        weeklyStats: addWeeklyXp(prev.weeklyStats, xpBonus, 2, 0),
        activities: [activity, ...prev.activities],
        lastUpdated: nowISOTimestamp(),
      };

      const evaluated = evaluateBadgesAndMissions(draft, {
        savedDelta: params.type === 'saving' ? params.amount : 0,
      });
      badgeUnlocked = evaluated.newlyUnlockedBadgeTitle;
      return evaluated.nextState;
    });

    if (result.ok && params.type === 'saving') {
      setCelebration({
        title: 'Tabungan Bertambah!',
        subtitle: `Kamu berhasil menyisihkan ${formatRupiah(params.amount)}.`,
        xpEarned: 20,
        coinsEarned: 10,
        unlockedBadgeTitle: badgeUnlocked,
      });
    }

    return result;
  }, []);

  const depositToGoal: AppContextValue['depositToGoal'] = useCallback(
    (goalId, amount, fromVirtualBalance) => {
      if (amount <= 0) {
        return { ok: false, error: 'Nominal setoran harus lebih dari Rp0.' };
      }
      let result: { ok: boolean; error?: string } = { ok: true };
      let goalTitle = '';
      let badgeUnlocked: string | undefined;

      setState((prev) => {
        const goal = prev.savingsGoals.find((g) => g.id === goalId);
        if (!goal) {
          result = { ok: false, error: 'Target tabungan tidak ditemukan.' };
          return prev;
        }
        goalTitle = goal.title;
        const summary = computeFinancialSummary(prev.transactions);

        if (fromVirtualBalance && amount > summary.virtualBalance) {
          result = {
            ok: false,
            error: `Saldo virtual tidak mencukupi (tersedia ${formatRupiah(summary.virtualBalance)}).`,
          };
          return prev;
        }

        const newTransactions = [...prev.transactions];
        if (!fromVirtualBalance) {
          // Saving from physical piggy bank cash -> add matching income entry first so ledger balances
          newTransactions.unshift({
            id: uid('tx-cash'),
            date: todayISODate(),
            description: `Uang Tunai Celengan untuk ${goal.title}`,
            category: 'Celengan Fisik',
            amount,
            type: 'income',
          });
        }
        newTransactions.unshift({
          id: uid('tx-sav'),
          date: todayISODate(),
          description: `Setoran ke ${goal.title}`,
          category: 'Tabungan',
          amount,
          type: 'saving',
          goalId: goal.id,
        });

        const newGoals = prev.savingsGoals.map((g) =>
          g.id === goalId ? { ...g, currentAmount: g.currentAmount + amount } : g,
        );

        const xpBonus = 25;
        const coinBonus = 15;
        const updatedAmount = goal.currentAmount + amount;
        const pct = Math.min(100, Math.round((updatedAmount / goal.targetAmount) * 100));

        const activity: ActivityLog = {
          id: uid('act-goal'),
          timestamp: nowISOTimestamp(),
          category: 'finance',
          title: `Menabung ${formatRupiah(amount)} untuk ${goal.title}`,
          detail: `Terkumpul ${formatRupiah(updatedAmount)} (${pct}% dari target ${formatRupiah(
            goal.targetAmount,
          )}).`,
          xpEarned: xpBonus,
          coinsEarned: coinBonus,
          amountRupiah: amount,
          readByParent: false,
        };

        const draft: AppState = {
          ...prev,
          child: {
            ...prev.child,
            xp: prev.child.xp + xpBonus,
            coins: prev.child.coins + coinBonus,
          },
          transactions: newTransactions,
          savingsGoals: newGoals,
          weeklyStats: addWeeklyXp(prev.weeklyStats, xpBonus, 2, 0),
          activities: [activity, ...prev.activities],
          lastUpdated: nowISOTimestamp(),
        };

        const evaluated = evaluateBadgesAndMissions(draft, { savedDelta: amount });
        badgeUnlocked = evaluated.newlyUnlockedBadgeTitle;
        return evaluated.nextState;
      });

      if (result.ok && goalTitle) {
        setCelebration({
          title: 'Setoran Tabungan Berhasil!',
          subtitle: `${formatRupiah(amount)} ditambahkan ke "${goalTitle}".`,
          xpEarned: 25,
          coinsEarned: 15,
          unlockedBadgeTitle: badgeUnlocked,
        });
      }

      return result;
    },
    [],
  );

  const createSavingsGoal = useCallback((title: string, targetAmount: number, emoji: string) => {
    setState((prev) => ({
      ...prev,
      savingsGoals: [
        ...prev.savingsGoals,
        {
          id: uid('goal'),
          title: title.trim(),
          emoji: emoji || '🎯',
          targetAmount,
          currentAmount: 0,
          createdAt: todayISODate(),
        },
      ],
      activities: [
        {
          id: uid('act-new-goal'),
          timestamp: nowISOTimestamp(),
          category: 'finance',
          title: `Membuat Target Tabungan Baru: ${title}`,
          detail: `Target impian sebesar ${formatRupiah(targetAmount)}.`,
          amountRupiah: targetAmount,
          readByParent: false,
        },
        ...prev.activities,
      ],
      lastUpdated: nowISOTimestamp(),
    }));
  }, []);

  const sendParentAllowance = useCallback((amount: number, note: string) => {
    if (amount <= 0) return;
    setState((prev) => ({
      ...prev,
      transactions: [
        {
          id: uid('tx-parent'),
          date: todayISODate(),
          description: note.trim() || `Kiriman Uang Saku dari ${prev.parent.name}`,
          category: 'Uang Saku Orang Tua',
          amount,
          type: 'income',
        },
        ...prev.transactions,
      ],
      activities: [
        {
          id: uid('act-parent-send'),
          timestamp: nowISOTimestamp(),
          category: 'finance',
          title: `${prev.parent.name} Mengirim Uang Saku ${formatRupiah(amount)}`,
          detail: note.trim() || 'Tambahan uang saku virtual untuk latihan pengelolaan keuangan.',
          amountRupiah: amount,
          readByParent: true,
        },
        ...prev.activities,
      ],
      lastUpdated: nowISOTimestamp(),
    }));
  }, []);

  const addParentGoalBonus = useCallback((goalId: string, amount: number) => {
    if (amount <= 0) return;
    setState((prev) => {
      const goal = prev.savingsGoals.find((g) => g.id === goalId);
      if (!goal) return prev;
      return {
        ...prev,
        transactions: [
          {
            id: uid('tx-pbonus-sav'),
            date: todayISODate(),
            description: `Apresiasi Tabungan Orang Tua: ${goal.title}`,
            category: 'Tabungan',
            amount,
            type: 'saving',
            goalId,
          },
          {
            id: uid('tx-pbonus-inc'),
            date: todayISODate(),
            description: `Bonus Apresiasi dari ${prev.parent.name}`,
            category: 'Apresiasi Orang Tua',
            amount,
            type: 'income',
          },
          ...prev.transactions,
        ],
        savingsGoals: prev.savingsGoals.map((g) =>
          g.id === goalId ? { ...g, currentAmount: g.currentAmount + amount } : g,
        ),
        activities: [
          {
            id: uid('act-pbonus'),
            timestamp: nowISOTimestamp(),
            category: 'finance',
            title: `${prev.parent.name} Memberi Apresiasi Tabungan +${formatRupiah(amount)}`,
            detail: `Dukungan langsung untuk target "${goal.title}".`,
            amountRupiah: amount,
            readByParent: true,
          },
          ...prev.activities,
        ],
        lastUpdated: nowISOTimestamp(),
      };
    });
  }, []);

  const updateParentSettings: AppContextValue['updateParentSettings'] = useCallback((updates) => {
    setState((prev) => ({
      ...prev,
      child: {
        ...prev.child,
        name: updates.childName !== undefined ? updates.childName : prev.child.name,
        age: updates.childAge !== undefined ? updates.childAge : prev.child.age,
        dailyXpTarget:
          updates.dailyXpTarget !== undefined ? updates.dailyXpTarget : prev.child.dailyXpTarget,
      },
      parent: {
        ...prev.parent,
        weeklyReportReminder:
          updates.weeklyReportReminder !== undefined
            ? updates.weeklyReportReminder
            : prev.parent.weeklyReportReminder,
      },
      lastUpdated: nowISOTimestamp(),
    }));
  }, []);

  const markNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      activities: prev.activities.map((a) => ({ ...a, readByParent: true })),
    }));
  }, []);

  return (
    <AppContext.Provider
      value={{
        state,
        isHydrated,
        celebration,
        dismissCelebration,
        loginDemo,
        logout,
        switchRole,
        resetDemoData,
        completeLesson,
        loseHeart,
        refillHearts,
        claimDailyMission,
        recordEntrepreneurRun,
        recordImpulseDecision,
        recordDilemmaCompletion,
        addTransaction,
        depositToGoal,
        createSavingsGoal,
        sendParentAllowance,
        addParentGoalBonus,
        updateParentSettings,
        markNotificationsRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
