export interface GetStreakResult {
  cycleDay: number;
  currentStreak: number;
  longestStreak: number;
  cycleLength: number;
  todayReward: number;
  nextReward: number;
  isSaverUsed: boolean;
  isCheckedInToday: boolean;
}