export interface SleepSession {
  id: string;
  date: string; // YYYY-MM-DD
  bedtime: string; // ISO timestamp
  wakeTime: string; // ISO timestamp
  durationMin: number;
  targetMin: number;
  deepMin: number;
  lightMin: number;
  remMin: number;
  awakeMin: number;
  restlessnessScore: number; // 0 (still) – 100 (restless)
  hrvMs: number | null;
  restingHrBpm: number | null;
  strainScore: number | null; // 0 – 21 scale
  wokeInWindow?: boolean;
}

export interface ComputedSleepMetrics {
  hasData: boolean;
  recoveryPct: number | null;
  sleepPerformancePct: number | null;
  strainScore: number | null;
  strainPct: number;
  achievedHoursLabel: string;
  targetHoursLabel: string;
  hrvLabel: string;
  restingHrLabel: string;
}

export function computeSleepMetrics(
  session: SleepSession | null,
  defaultTargetMin = 480,
): ComputedSleepMetrics {
  const targetMin = session?.targetMin ?? defaultTargetMin;
  const targetHoursLabel = (targetMin / 60).toFixed(1);

  if (!session) {
    return {
      hasData: false,
      recoveryPct: null,
      sleepPerformancePct: null,
      strainScore: null,
      strainPct: 0,
      achievedHoursLabel: '—',
      targetHoursLabel,
      hrvLabel: '—',
      restingHrLabel: '—',
    };
  }

  const sleepPerformancePct = Math.min(
    100,
    Math.max(0, Math.round((session.durationMin / Math.max(1, targetMin)) * 100)),
  );

  // Recovery combines sleep performance (70%) and stillness (30%)
  const stillnessScore = Math.max(0, Math.min(100, 100 - session.restlessnessScore));
  const recoveryPct = Math.min(
    100,
    Math.max(0, Math.round(sleepPerformancePct * 0.7 + stillnessScore * 0.3)),
  );

  const strainScore =
    session.strainScore !== null ? Math.min(21, Math.max(0, session.strainScore)) : null;
  const strainPct = strainScore !== null ? Math.round((strainScore / 21) * 100) : 0;

  return {
    hasData: true,
    recoveryPct,
    sleepPerformancePct,
    strainScore,
    strainPct,
    achievedHoursLabel: (session.durationMin / 60).toFixed(1),
    targetHoursLabel,
    hrvLabel: session.hrvMs !== null ? `${Math.round(session.hrvMs)}` : '—',
    restingHrLabel:
      session.restingHrBpm !== null ? `${Math.round(session.restingHrBpm)}` : '—',
  };
}

