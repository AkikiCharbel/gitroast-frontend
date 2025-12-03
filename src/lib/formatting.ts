import { format, formatDistanceToNow, parseISO } from 'date-fns';

/**
 * Formats an ISO date string to a readable format
 */
export function formatDate(dateString: string): string {
  const date = parseISO(dateString);
  return format(date, 'MMM d, yyyy');
}

/**
 * Formats an ISO date string to include time
 */
export function formatDateTime(dateString: string): string {
  const date = parseISO(dateString);
  return format(date, 'MMM d, yyyy h:mm a');
}

/**
 * Formats an ISO date string as relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(dateString: string): string {
  const date = parseISO(dateString);
  return formatDistanceToNow(date, { addSuffix: true });
}

/**
 * Formats a score as a fraction string (e.g., "75 / 100")
 */
export function formatScore(score: number): string {
  return `${Math.round(score)} / 100`;
}

/**
 * Formats a price in USD
 */
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats a number with commas for thousands
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

/**
 * Formats a time estimate string for display
 */
export function formatTimeEstimate(estimate: string): string {
  return estimate.toLowerCase();
}

/**
 * Formats a priority level with appropriate styling class
 */
export function getPriorityClass(priority: string): string {
  switch (priority.toLowerCase()) {
    case 'high':
      return 'bg-red-500/20 text-red-400 border-red-500/30';
    case 'medium':
      return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    case 'low':
      return 'bg-green-500/20 text-green-400 border-green-500/30';
    default:
      return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  }
}
