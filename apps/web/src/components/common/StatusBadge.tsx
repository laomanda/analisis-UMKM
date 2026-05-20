import { Badge } from '../ui/badge';

type Status = 'sehat' | 'waspada' | 'kritis' | 'bahaya' | 'aman';

type StatusBadgeProps = {
  status: Status;
  label?: string;
};

const statusLabels: Record<Status, string> = {
  sehat: 'Sehat',
  aman: 'Aman',
  waspada: 'Waspada',
  kritis: 'Kritis',
  bahaya: 'Bahaya',
};

export function StatusBadge({ status, label = statusLabels[status] }: StatusBadgeProps) {
  return <Badge variant={status === 'aman' ? 'sehat' : status}>{label}</Badge>;
}
