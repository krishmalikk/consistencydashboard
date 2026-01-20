import { Badge } from '../ui/Badge';
import type { ApplicationStatus } from '../../types';
import { STATUS_COLORS, STATUS_LABELS } from '../../types';

interface StatusBadgeProps {
  status: ApplicationStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Badge color={STATUS_COLORS[status]} size="md">
      {STATUS_LABELS[status]}
    </Badge>
  );
}
