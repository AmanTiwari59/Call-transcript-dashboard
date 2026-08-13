import { format, parseISO } from 'date-fns';

export function formatDuration(seconds: number): string {
  if (isNaN(seconds) || seconds < 0) return '0s';
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${secs}s`;
}

export function formatTimestamp(isoString: string): string {
  try {
    const date = parseISO(isoString);
    return format(date, 'MMM d, yyyy · hh:mm a');
  } catch {
    return isoString;
  }
}

export function formatDateShort(isoString: string): string {
  try {
    const date = parseISO(isoString);
    return format(date, 'MMM d, yyyy');
  } catch {
    return isoString;
  }
}

export function formatSentiment(score: number): { label: string; text: string; color: string } {
  const formattedScore = (score > 0 ? '+' : '') + score.toFixed(2);
  if (score >= 0.25) {
    return { label: 'Positive', text: formattedScore, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
  } else if (score <= -0.25) {
    return { label: 'Negative', text: formattedScore, color: 'text-rose-700 bg-rose-50 border-rose-200' };
  }
  return { label: 'Neutral', text: formattedScore, color: 'text-amber-700 bg-amber-50 border-amber-200' };
}
