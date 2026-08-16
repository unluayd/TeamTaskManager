import { Badge } from "@/components/ui/badge";

// Gorev durumunu shadcn Badge bileseniyle okunabilir etiket olarak gosterir.
function StatusBadge({ status }) {
  const statusLabels = {
    pending: "Bekliyor",
    "in-progress": "Devam ediyor",
    completed: "Tamamlandi"
  };

  const statusStyles = {
    pending: "border-amber-200 bg-amber-50 text-amber-800",
    "in-progress": "border-sky-200 bg-sky-50 text-sky-800",
    completed: "border-emerald-200 bg-emerald-50 text-emerald-800"
  };

  return (
    <Badge variant="outline" className={statusStyles[status]}>
      {statusLabels[status] || status}
    </Badge>
  );
}

export default StatusBadge;