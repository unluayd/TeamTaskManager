import StatusBadge from "./StatusBadge.jsx";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";

// ISO tarihini kullanicinin kolay okuyacagi Turkce tarih ve saat bicimine donusturur.
function formatDate(dateValue) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(dateValue));
}

// Oncelik degerini Turkce metne cevirir ve shadcn Badge gorunumuyle sunar.
function PriorityTag({ priority }) {
  const priorityLabels = {
    low: "Dusuk",
    medium: "Orta",
    high: "Yuksek"
  };

  const priorityStyles = {
    low: "border-slate-200 bg-slate-50 text-slate-700",
    medium: "border-orange-200 bg-orange-50 text-orange-800",
    high: "border-rose-200 bg-rose-50 text-rose-800"
  };

  return (
    <Badge variant="outline" className={priorityStyles[priority]}>
      {priorityLabels[priority] || priority}
    </Badge>
  );
}

// API'den gelen son guncellenen gorevleri masaustu ve mobil uyumlu tabloda listeler.
function TaskTable({ onDelete, onEdit, tasks }) {
  if (tasks.length === 0) {
    return <p className="py-12 text-center text-sm text-slate-500">Henuz goruntulenecek bir gorev bulunmuyor.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-175 text-left text-sm">
        <thead>
          <tr className="border-y border-slate-100 bg-slate-50/70 text-xs uppercase tracking-normal text-slate-500">
            <th scope="col" className="px-4 py-3 font-medium">Gorev</th>
            <th scope="col" className="px-4 py-3 font-medium">Sorumlu</th>
            <th scope="col" className="px-4 py-3 font-medium">Oncelik</th>
            <th scope="col" className="px-4 py-3 font-medium">Durum</th>
            <th scope="col" className="px-4 py-3 font-medium">Guncelleme</th>
            <th scope="col" className="px-4 py-3 text-right font-medium">Islem</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id} className="border-b border-slate-100 last:border-b-0">
              <td className="px-4 py-4">
                <strong className="block font-semibold text-slate-900">{task.title}</strong>
                <span className="mt-1 block max-w-80 truncate text-xs text-slate-500">{task.description}</span>
              </td>
              <td className="px-4 py-4 text-slate-700">{task.assignee}</td>
              <td className="px-4 py-4">
                <PriorityTag priority={task.priority} />
              </td>
              <td className="px-4 py-4">
                <StatusBadge status={task.status} />
              </td>
              <td className="px-4 py-4 whitespace-nowrap text-xs text-slate-500">{formatDate(task.updatedAt)}</td>
              <td className="px-4 py-4">
                <div className="flex justify-end gap-1">
                  <Button type="button" variant="ghost" size="icon-sm" title="Gorevi duzenle" aria-label={`${task.title} gorevini duzenle`} onClick={() => onEdit(task)}><Pencil /></Button>
                  <Button type="button" variant="ghost" size="icon-sm" title="Gorevi sil" aria-label={`${task.title} gorevini sil`} className="text-rose-600 hover:bg-rose-50 hover:text-rose-700" onClick={() => onDelete(task)}><Trash2 /></Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TaskTable;