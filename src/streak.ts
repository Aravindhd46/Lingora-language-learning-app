// Use local calendar days, rather than 24-hour offsets, across DST changes.
export function activeDayStreak(timestamps: readonly number[], now = new Date()): number {
  const days = new Set(timestamps.filter((time) => Number.isFinite(time) && time <= now.getTime())
    .map((time) => new Date(time).toDateString()));
  const day = new Date(now);
  day.setHours(12, 0, 0, 0);
  if (!days.has(day.toDateString())) day.setDate(day.getDate() - 1);
  let streak = 0;
  while (days.has(day.toDateString())) {
    streak++;
    day.setDate(day.getDate() - 1);
  }
  return streak;
}
