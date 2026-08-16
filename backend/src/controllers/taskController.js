import { getNextTaskId, tasks } from "../data/tasks.js";
import { createHttpError } from "../utils/httpError.js";
import { queryTasks } from "../utils/taskQuery.js";

// URL parametresindeki kimligi sayiya cevirir ve gecerli olup olmadigini kontrol eder.
function findTaskById(taskId) {
  const numericTaskId = Number(taskId);

  if (!Number.isInteger(numericTaskId) || numericTaskId < 1) {
    return undefined;
  }

  return tasks.find((task) => task.id === numericTaskId);
}

// Tum gorevleri filtreleme, siralama ve sayfalama parametreleriyle istemciye dondurur.
function getTasks(request, response) {
  const result = queryTasks(tasks, request.query);

  response.status(200).json(result);
}

// Baslik veya aciklama alaninda anahtar kelime gecen gorevleri arar.
function searchTasks(request, response) {
  const keyword = request.query.keyword?.trim();

  if (!keyword) {
    throw createHttpError(400, "keyword sorgu parametresi zorunludur.");
  }

  const normalizedKeyword = keyword.toLocaleLowerCase("tr-TR");
  const matchingTasks = tasks.filter((task) => {
    const searchableText = `${task.title} ${task.description}`.toLocaleLowerCase("tr-TR");

    return searchableText.includes(normalizedKeyword);
  });

  response.status(200).json({
    data: matchingTasks
  });
}

// URL icindeki sorumlu adi ile eslesen gorevleri listeler.
function getTasksByAssignee(request, response) {
  const assignee = request.params.assignee.trim().toLocaleLowerCase("tr-TR");
  const matchingTasks = tasks.filter(
    (task) => task.assignee.toLocaleLowerCase("tr-TR") === assignee
  );

  response.status(200).json({
    data: matchingTasks
  });
}

// Belirtilen kimlige sahip tek gorevi dondurur.
function getTaskById(request, response) {
  const task = findTaskById(request.params.id);

  if (!task) {
    return response.status(404).json({
      message: "Gorev bulunamadi."
    });
  }

  return response.status(200).json({
    data: task
  });
}

// Istek govdesinden yeni gorev nesnesi olusturur ve bellek ici listeye ekler.
function createTask(request, response) {
  const { title, description, priority, assignee, status = "pending" } = request.body;
  const now = new Date().toISOString();
  const newTask = {
    id: getNextTaskId(),
    title,
    description,
    priority,
    assignee,
    status,
    createdAt: now,
    updatedAt: now
  };

  tasks.push(newTask);

  return response.status(201).json({
    message: "Gorev basariyla olusturuldu.",
    data: newTask
  });
}

// Var olan gorevin gonderilen alanlarini gunceller ve guncellenme zamanini yeniler.
function updateTask(request, response) {
  const task = findTaskById(request.params.id);

  if (!task) {
    return response.status(404).json({
      message: "Gorev bulunamadi."
    });
  }

  const { title, description, priority, assignee, status } = request.body;

  task.title = title ?? task.title;
  task.description = description ?? task.description;
  task.priority = priority ?? task.priority;
  task.assignee = assignee ?? task.assignee;
  task.status = status ?? task.status;
  task.updatedAt = new Date().toISOString();

  return response.status(200).json({
    message: "Gorev basariyla guncellendi.",
    data: task
  });
}

// Gorevi diziden cikarir ve silme isleminin sonucunu bildirir.
function deleteTask(request, response) {
  const task = findTaskById(request.params.id);

  if (!task) {
    return response.status(404).json({
      message: "Gorev bulunamadi."
    });
  }

  const taskIndex = tasks.findIndex((currentTask) => currentTask.id === task.id);
  tasks.splice(taskIndex, 1);

  return response.status(200).json({
    message: "Gorev basariyla silindi."
  });
}

export {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  getTasksByAssignee,
  searchTasks,
  updateTask
};