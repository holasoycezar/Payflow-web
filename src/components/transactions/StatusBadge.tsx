import { Badge } from "@/components/ui/badge";

export function StatusBadge({ status }: { status: "PENDING" | "PROCESSED" | "FAILED" }) {
  if (status === "PROCESSED") return <Badge variant="success">Processed</Badge>;
  if (status === "PENDING") return <Badge variant="warning">Pending</Badge>;
  return <Badge variant="destructive">Failed</Badge>;
}
