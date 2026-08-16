import { useEffect, useState } from "react";
import { Activity, CheckCircle2, ChevronLeft, ChevronRight, Clock3, Filter, Layers3, ListTodo, Plus, RefreshCw, Search, X } from "lucide-react";
import MetricCard from "./components/MetricCard.jsx";
import TaskDialog from "./components/TaskDialog.jsx";
import TaskTable from "./components/TaskTable.jsx";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { createTask, deleteTask, getDashboardData, updateTask } from "./services/api.js";

// Listeleme davranisinin API ile uyumlu varsayilan filtre degerlerini tanimlar.
const defaultFilters = {
  keyword: "",
  status: "",
  priority: "",
  assignee: "",
  sort: "updatedAt",
  order: "desc",
  page: 1,
  limit: 8
};

// Uygulama, backend ozetini ve en son guncellenen gorevleri ilk acilista getirir.
function App() {
  const [dashboard, setDashboard] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [draftFilters, setDraftFilters] = useState(defaultFilters);
  const [activeFilters, setActiveFilters] = useState(defaultFilters);
  const [isTaskDialogOpen, setIsTaskDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);

  // API verisini yeniler; hem ilk yuklemede hem kullanici yenileme isteginde kullanilir.
  async function loadDashboard(filters = activeFilters) {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const data = await getDashboardData(filters);
      setDashboard(data);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard(activeFilters);
  }, []);

  const summary = dashboard?.summary;

  // Filtre formunu gonderir ve sonucu ilk sayfadan yeniden yukler.
  function applyFilters(event) {
    event.preventDefault();
    const nextFilters = { ...draftFilters, page: 1 };
    setDraftFilters(nextFilters);
    setActiveFilters(nextFilters);
    loadDashboard(nextFilters);
  }

  // Tum filtreleri varsayilan durumuna dondurur ve gorev listesini yeniden yukler.
  function resetFilters() {
    setDraftFilters(defaultFilters);
    setActiveFilters(defaultFilters);
    loadDashboard(defaultFilters);
  }

  // Sayfa degistiginde mevcut filtreleri koruyarak ilgili API sayfasini getirir.
  function changePage(page) {
    const nextFilters = { ...activeFilters, page };
    setActiveFilters(nextFilters);
    loadDashboard(nextFilters);
  }

  // Form kaydini olusturma veya guncelleme moduna gore API'ye iletir.
  async function saveTask(task, taskId) {
    setIsSaving(true);
    setErrorMessage("");

    try {
      if (taskId) {
        await updateTask(taskId, task);
      } else {
        await createTask(task);
      }

      setIsTaskDialogOpen(false);
      setSelectedTask(null);
      await loadDashboard(activeFilters);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSaving(false);
    }
  }

  // Silme onayindan sonra gorevi API'den kaldirir ve listeyi yeniler.
  async function removeTask() {
    if (!taskToDelete) {
      return;
    }

    try {
      await deleteTask(taskToDelete.id);
      setTaskToDelete(null);
      await loadDashboard(activeFilters);
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  // Duzenleme modalini secilen gorevin guncel verisiyle acar.
  function openEditDialog(task) {
    setSelectedTask(task);
    setIsTaskDialogOpen(true);
  }

  return (
    <main className="min-h-screen bg-[#f6f8f6] text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-lg bg-emerald-800 text-sm font-bold text-white" aria-hidden="true">TT</span>
          <div>
              <p className="text-xs font-semibold uppercase tracking-normal text-emerald-700">Ekip operasyonlari</p>
              <h1 className="mt-0.5 text-lg font-semibold tracking-normal">Team Task Manager</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 text-sm font-medium text-emerald-700 sm:flex"><span className="size-2 rounded-full bg-emerald-500" />API baglantisi</span>
            <Button variant="outline" size="sm" onClick={() => loadDashboard(activeFilters)} disabled={isLoading}>
              <RefreshCw className={`size-4 ${isLoading ? "animate-spin" : ""}`} aria-hidden="true" />
              Yenile
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8">
        <section className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end" aria-labelledby="overview-title">
          <div>
            <p className="text-2xl font-semibold tracking-normal text-emerald-800 sm:text-3xl">Ekip Gorev Durumu</p>
            <h2 id="overview-title" className="mt-2 whitespace-nowrap text-[clamp(0.875rem,3.5vw,1.25rem)] font-semibold tracking-normal text-slate-950">Gorev akisini tek ekranda takip edin.</h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">Durum dagilimini ve son guncellenen isleri backend API uzerinden goruntuleyin.</p>
          </div>
          <div className="flex items-center gap-2 rounded-md border border-emerald-100 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800">
            <Activity className="size-4" aria-hidden="true" />Canli veri gorunumu
          </div>
        </section>

        <section className="mb-7 rounded-lg border border-slate-200 bg-white p-4 shadow-sm" aria-label="Gorev filtreleri">
          <form className="grid gap-3 lg:grid-cols-[minmax(0,1.6fr)_repeat(4,minmax(0,1fr))_auto]" onSubmit={applyFilters}>
            <label className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <Input className="pl-9" value={draftFilters.keyword} onChange={(event) => setDraftFilters((filters) => ({ ...filters, keyword: event.target.value }))} placeholder="Baslik veya aciklamada ara" />
            </label>
            <Select value={draftFilters.status || "all"} onValueChange={(status) => setDraftFilters((filters) => ({ ...filters, status: status === "all" ? "" : status }))}>
              <SelectTrigger className="w-full"><SelectValue placeholder="Tum durumlar" /></SelectTrigger>
              <SelectContent><SelectItem value="all">Tum durumlar</SelectItem><SelectItem value="pending">Bekliyor</SelectItem><SelectItem value="in-progress">Devam ediyor</SelectItem><SelectItem value="completed">Tamamlandi</SelectItem></SelectContent>
            </Select>
            <Select value={draftFilters.priority || "all"} onValueChange={(priority) => setDraftFilters((filters) => ({ ...filters, priority: priority === "all" ? "" : priority }))}>
              <SelectTrigger className="w-full"><SelectValue placeholder="Tum oncelikler" /></SelectTrigger>
              <SelectContent><SelectItem value="all">Tum oncelikler</SelectItem><SelectItem value="low">Dusuk</SelectItem><SelectItem value="medium">Orta</SelectItem><SelectItem value="high">Yuksek</SelectItem></SelectContent>
            </Select>
            <Select value={`${draftFilters.sort}-${draftFilters.order}`} onValueChange={(value) => { const [sort, order] = value.split("-"); setDraftFilters((filters) => ({ ...filters, sort, order })); }}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="updatedAt-desc">Son guncellenen</SelectItem><SelectItem value="createdAt-desc">Yeni eklenen</SelectItem><SelectItem value="title-asc">Baslik A-Z</SelectItem><SelectItem value="priority-desc">Oncelik yuksek</SelectItem></SelectContent>
            </Select>
            <div className="flex gap-2">
              <Button type="submit" className="flex-1"><Filter className="size-4" aria-hidden="true" />Uygula</Button>
              <Button type="button" variant="outline" size="icon" title="Filtreleri temizle" aria-label="Filtreleri temizle" onClick={resetFilters}><X /></Button>
            </div>
          </form>
        </section>

        {errorMessage && (
          <Card className="mb-6 border-rose-200 bg-rose-50 py-0" role="alert">
            <CardContent className="p-4 text-sm text-rose-800"><strong>Veri yuklenemedi. </strong>{errorMessage}</CardContent>
          </Card>
        )}

        {isLoading && !dashboard && (
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Yukleniyor">
            {[1, 2, 3, 4].map((item) => <Skeleton key={item} className="h-38 rounded-lg bg-slate-200" />)}
          </section>
        )}

        {summary && (
          <>
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Gorev ozet metrikleri">
              <MetricCard icon={Layers3} tone="bg-slate-100 text-slate-700" label="Toplam gorev" value={summary.totalTasks} description="Tum aktif kayitlar" />
              <MetricCard icon={Clock3} tone="bg-amber-100 text-amber-700" label="Bekleyen" value={summary.byStatus.pending} description="Baslamayi bekleyen isler" />
              <MetricCard icon={ListTodo} tone="bg-sky-100 text-sky-700" label="Devam eden" value={summary.byStatus["in-progress"]} description="Uzerinde calisilan isler" />
              <MetricCard icon={CheckCircle2} tone="bg-emerald-100 text-emerald-700" label="Tamamlanan" value={summary.byStatus.completed} description="Sonuclanan isler" />
            </section>

            <Card className="mt-7 rounded-lg border-slate-200 py-0 shadow-sm" aria-labelledby="task-panel-title">
              <CardHeader className="flex flex-row items-start justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:px-6">
                <div>
                  <CardTitle id="task-panel-title" className="text-2xl font-semibold tracking-normal text-emerald-800 sm:text-3xl">Gorev Yonetimi</CardTitle>
                  <p className="mt-2 whitespace-nowrap text-[clamp(0.875rem,3.5vw,1.25rem)] font-semibold tracking-normal text-slate-950">Son guncellenen gorevler</p>
                </div>
                <div className="flex items-center gap-3"><span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{dashboard.pagination.totalItems} kayit</span><Button size="sm" onClick={() => { setSelectedTask(null); setIsTaskDialogOpen(true); }}><Plus className="size-4" />Yeni gorev</Button></div>
              </CardHeader>
              <CardContent className="p-0"><TaskTable tasks={dashboard.tasks} onEdit={openEditDialog} onDelete={setTaskToDelete} /></CardContent>
            </Card>

            <nav className="mt-4 flex items-center justify-between gap-3" aria-label="Gorev sayfalama">
              <p className="text-sm text-slate-500">Sayfa {dashboard.pagination.page} / {dashboard.pagination.totalPages}</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" disabled={dashboard.pagination.page === 1 || isLoading} onClick={() => changePage(dashboard.pagination.page - 1)}><ChevronLeft />Onceki</Button>
                <Button variant="outline" size="sm" disabled={dashboard.pagination.page === dashboard.pagination.totalPages || isLoading} onClick={() => changePage(dashboard.pagination.page + 1)}>Sonraki<ChevronRight /></Button>
              </div>
            </nav>
          </>
        )}
      </div>

      <TaskDialog open={isTaskDialogOpen} onOpenChange={setIsTaskDialogOpen} task={selectedTask} onSave={saveTask} isSaving={isSaving} />
      <AlertDialog open={Boolean(taskToDelete)} onOpenChange={(open) => !open && setTaskToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader><AlertDialogTitle>Gorev silinsin mi?</AlertDialogTitle><AlertDialogDescription><strong>{taskToDelete?.title}</strong> gorevi kalici olarak silinecek. Bu islem geri alinamaz.</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter><AlertDialogCancel>Vazgec</AlertDialogCancel><AlertDialogAction variant="destructive" onClick={removeTask}>Gorevi sil</AlertDialogAction></AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}

export default App;
