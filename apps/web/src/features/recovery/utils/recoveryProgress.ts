/**
 * Helper to generate consistent, scoped item IDs for recovery checklist.
 * Format: {checkupId}-day-{day}-item-{index}
 *
 * TODO: scope progress by checkupId when backend persistence is added.
 */
export function getRecoveryItemId(day: number, index: number, checkupId = 'demo-checkup'): string {
  return `${checkupId}-day-${day}-item-${index}`;
}
