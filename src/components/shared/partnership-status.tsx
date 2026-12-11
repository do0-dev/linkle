import { Badge } from "@/components/ui/badge";
import {
  PARTNERSHIP_STATUS_LABEL,
  type PartnershipStatus,
} from "@/lib/domain/partnership";

const TONE: Record<
  PartnershipStatus,
  "neutral" | "brand" | "success" | "warning" | "danger" | "outline"
> = {
  proposed: "warning",
  negotiating: "warning",
  confirmed: "brand",
  in_progress: "brand",
  report_submitted: "warning",
  revision_requested: "danger",
  completed: "success",
  declined: "outline",
  cancelled: "outline",
};

export function PartnershipStatusBadge({
  status,
}: {
  status: PartnershipStatus;
}) {
  return (
    <Badge tone={TONE[status]} size="md">
      {PARTNERSHIP_STATUS_LABEL[status]}
    </Badge>
  );
}
