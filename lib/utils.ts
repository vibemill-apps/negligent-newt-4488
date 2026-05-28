export function formatGrade(value: number): string {
  return value.toFixed(1);
}

export function formatGPA(value: number): string {
  return value.toFixed(2);
}

export function daysUntil(dateStr: string): number {
  const now = new Date();
  const target = new Date(dateStr);
  const diff = target.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
