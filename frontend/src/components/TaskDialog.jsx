import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

// Yeni gorev ve duzenleme islemlerinde kullanilan baslangic form degerlerini tanimlar.
const emptyTask = {
  title: "",
  description: "",
  assignee: "",
  priority: "medium",
  status: "pending"
};

// Gorev formunu olusturma ve guncelleme modlarinda tekrar kullanilabilir modal olarak sunar.
function TaskDialog({ isSaving, onOpenChange, onSave, open, task }) {
  const [form, setForm] = useState(emptyTask);

  useEffect(() => {
    setForm(task ? {
      title: task.title,
      description: task.description,
      assignee: task.assignee,
      priority: task.priority,
      status: task.status
    } : emptyTask);
  }, [task, open]);

  // Metin alanlarindaki degisiklikleri ilgili form alanina yazar.
  function updateField(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  // Form gecerliyse kaydetme islemini ust bilesene devreder.
  async function handleSubmit(event) {
    event.preventDefault();
    await onSave(form, task?.id);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{task ? "Gorevi duzenle" : "Yeni gorev olustur"}</DialogTitle>
          <DialogDescription>Gorev bilgisini ekip akisina uygun sekilde girin.</DialogDescription>
        </DialogHeader>
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Gorev basligi
            <Input name="title" value={form.title} onChange={updateField} placeholder="Ornek: API dokumantasyonunu tamamla" required />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Aciklama
            <Textarea name="description" value={form.description} onChange={updateField} placeholder="Gorevin kapsam ve teslim bilgisini yazin." required />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Sorumlu
            <Input name="assignee" value={form.assignee} onChange={updateField} placeholder="Calisan adi" required />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Oncelik
              <Select value={form.priority} onValueChange={(priority) => setForm((currentForm) => ({ ...currentForm, priority }))}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="low">Dusuk</SelectItem><SelectItem value="medium">Orta</SelectItem><SelectItem value="high">Yuksek</SelectItem></SelectContent>
              </Select>
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Durum
              <Select value={form.status} onValueChange={(status) => setForm((currentForm) => ({ ...currentForm, status }))}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="pending">Bekliyor</SelectItem><SelectItem value="in-progress">Devam ediyor</SelectItem><SelectItem value="completed">Tamamlandi</SelectItem></SelectContent>
              </Select>
            </label>
          </div>
          <DialogFooter className="mt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Vazgec</Button>
            <Button type="submit" disabled={isSaving}>{isSaving ? "Kaydediliyor..." : task ? "Degisiklikleri kaydet" : "Gorevi olustur"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default TaskDialog;