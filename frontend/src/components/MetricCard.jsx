import { Card, CardContent } from "@/components/ui/card";

// Dashboard metrigini shadcn Card bileseniyle ikon, deger ve aciklama olarak sunar.
function MetricCard({ description, icon: Icon, label, tone, value }) {
  return (
    <Card className="rounded-lg border-slate-200 py-0 shadow-none transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm font-medium text-slate-600">{label}</p>
          <span className={`grid size-9 place-items-center rounded-md ${tone}`}>
            <Icon className="size-4" aria-hidden="true" />
          </span>
        </div>
        <strong className="mt-5 block text-4xl font-semibold tracking-normal text-slate-950">{value}</strong>
        <p className="mt-2 text-sm text-slate-500">{description}</p>
      </CardContent>
    </Card>
  );
}

export default MetricCard;