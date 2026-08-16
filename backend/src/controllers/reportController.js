import { tasks } from "../data/tasks.js";
import { PRIORITIES, STATUSES } from "../utils/taskValues.js";

// Tamamlanan gorevlerin toplam sayisini dondurur.
function getCompletedReport(request, response) {
  const completedCount = tasks.filter((task) => task.status === "completed").length;

  response.status(200).json({
    data: {
      count: completedCount
    }
  });
}

// Bekleyen gorevlerin toplam sayisini dondurur.
function getPendingReport(request, response) {
  const pendingCount = tasks.filter((task) => task.status === "pending").length;

  response.status(200).json({
    data: {
      count: pendingCount
    }
  });
}

// Durum ve oncelik dagilimlarini baslangicta sifir degerleriyle olusturur.
function createDistribution(values) {
  return Object.fromEntries(values.map((value) => [value, 0]));
}

// Tum gorevlerin toplamini ve gruplara gore dagilimini tek yanitta birlestirir.
function getSummaryReport(request, response) {
  const byStatus = createDistribution(STATUSES);
  const byPriority = createDistribution(PRIORITIES);

  tasks.forEach((task) => {
    byStatus[task.status] += 1;
    byPriority[task.priority] += 1;
  });

  response.status(200).json({
    data: {
      totalTasks: tasks.length,
      byStatus,
      byPriority
    }
  });
}

export { getCompletedReport, getPendingReport, getSummaryReport };