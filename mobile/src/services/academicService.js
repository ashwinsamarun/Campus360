/**
 * Calculates required consecutive class attendances to reach target percentage R.
 * Formula:
 * x = ceil((R * T - P) / (1 - R))
 * Robustly accepts either (total, attended) or (attended, total),
 * and target rate as decimal (0.75) or whole percentage (75).
 */
export function calculateAttendanceRecovery(arg1, arg2, targetRateInput = 0.75) {
  const num1 = parseInt(arg1, 10) || 0;
  const num2 = parseInt(arg2, 10) || 0;

  // Determine T (total conducted) and P (attended)
  // Total conducted is always >= attended
  const T = Math.max(1, Math.max(num1, num2));
  const P = Math.min(T, Math.max(0, Math.min(num1, num2)));

  // Normalize target rate R between 0 and 0.999
  let R = typeof targetRateInput === 'number' ? targetRateInput : parseFloat(targetRateInput) || 0.75;
  if (R > 1) {
    R = R / 100;
  }
  R = Math.max(0.01, Math.min(0.99, R));

  const currentPct = (P / T) * 100;
  const currentRate = P / T;

  if (currentRate >= R) {
    // Classes that can be missed safely without falling below R:
    // (P) / (T + m) >= R => m <= (P - R * T) / R
    const missable = Math.max(0, Math.floor((P - R * T) / R));
    return {
      currentPct,
      currentPercentage: currentPct.toFixed(1),
      required: 0,
      classesNeeded: 0,
      achieved: true,
      status: 'safe',
      missable,
      safeBunks: missable,
      projectedTotal: T,
      projectedAttended: P,
      projectedPct: currentPct,
      projectedPercentage: currentPct.toFixed(1),
      headline: `Target ${(R * 100).toFixed(0)}% Achieved!`,
      explanation: `You are safely above target (${currentPct.toFixed(1)}%). You can safely miss up to ${missable} upcoming classes.`,
      detail: `You are safely above target (${currentPct.toFixed(1)}%). You can safely miss up to ${missable} upcoming classes.`,
    };
  }

  const numerator = R * T - P;
  const denominator = 1 - R;
  const required = Math.max(0, Math.ceil(numerator / denominator));

  const projectedTotal = T + required;
  const projectedAttended = P + required;
  const projectedPct = (projectedAttended / projectedTotal) * 100;

  return {
    currentPct,
    currentPercentage: currentPct.toFixed(1),
    required,
    classesNeeded: required,
    achieved: false,
    status: 'deficit',
    missable: 0,
    safeBunks: 0,
    projectedTotal,
    projectedAttended,
    projectedPct,
    projectedPercentage: projectedPct.toFixed(1),
    headline: `Attend next ${required} consecutive classes to reach ${(R * 100).toFixed(0)}%.`,
    explanation: `Attending ${required} more brings your record to ${projectedAttended}/${projectedTotal} (${projectedPct.toFixed(1)}%).`,
    detail: `Attending ${required} more brings your record to ${projectedAttended}/${projectedTotal} (${projectedPct.toFixed(1)}%).`,
  };
}

/**
 * Computes live quorum ratio and counts for faculty roster.
 */
export function calculateRosterQuorum(students = []) {
  const total = students.length;
  const present = students.filter((s) => s.status === 'present').length;
  const absent = students.filter((s) => s.status === 'absent').length;
  const onDuty = students.filter((s) => s.status === 'duty_leave').length;
  const presentPercent = total > 0 ? (present / total) * 100 : 0;

  return {
    total,
    present,
    absent,
    onDuty,
    presentPercent: presentPercent.toFixed(1),
  };
}
