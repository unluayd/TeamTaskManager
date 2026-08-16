// API temel adresi ortam degiskeninden okunur; yerel gelistirme icin varsayilan adres kullanilir.
const apiBaseUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Basarisiz HTTP yanitlarinin ekran tarafinda ayirt edilmesini saglayan hata tipi olusturur.
class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

// Ortak fetch davranisini tek noktada tutarak JSON, istek govdesi ve hata yanitlarini yonetir.
async function request(endpoint, options = {}) {
  const response = await fetch(`${apiBaseUrl}${endpoint}`, options);
  const payload = await response.json();

  if (!response.ok) {
    throw new ApiError(payload.message || "API istegi basarisiz oldu.", response.status);
  }

  return payload;
}

// Filtre nesnesini backend'in kabul ettigi sorgu metnine donusturur.
function createQueryString(filters) {
  const query = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== "" && value !== undefined && value !== null) {
      query.set(key, value);
    }
  });

  return query.toString();
}

// Gorev listesini filtreleme, siralama ve sayfalama secenekleriyle getirir.
async function getTasks(filters) {
  const { keyword, ...taskFilters } = filters;

  if (!keyword) {
    const queryString = createQueryString(taskFilters);
    return request(`/tasks?${queryString}`);
  }

  // Arama endpoint'i sayfalama desteklemedigi icin sonuc filtreleri istemci tarafinda uygulanir.
  const searchResponse = await request(`/tasks/search?${createQueryString({ keyword })}`);
  let tasks = searchResponse.data;

  if (taskFilters.status) {
    tasks = tasks.filter((task) => task.status === taskFilters.status);
  }

  if (taskFilters.priority) {
    tasks = tasks.filter((task) => task.priority === taskFilters.priority);
  }

  if (taskFilters.assignee) {
    const assignee = taskFilters.assignee.toLocaleLowerCase("tr-TR");
    tasks = tasks.filter((task) => task.assignee.toLocaleLowerCase("tr-TR") === assignee);
  }

  const direction = taskFilters.order === "asc" ? 1 : -1;
  const sortField = taskFilters.sort || "updatedAt";
  tasks.sort((firstTask, secondTask) => direction * String(firstTask[sortField]).localeCompare(String(secondTask[sortField]), "tr-TR"));

  const page = Number(taskFilters.page) || 1;
  const limit = Number(taskFilters.limit) || 8;
  const totalItems = tasks.length;

  return {
    data: tasks.slice((page - 1) * limit, page * limit),
    pagination: {
      page,
      limit,
      totalItems,
      totalPages: Math.max(1, Math.ceil(totalItems / limit))
    }
  };
}

// Dashboard icin gereken filtreli gorev listesi ve ozet raporunu paralel olarak yukler.
async function getDashboardData(filters) {
  const [tasksResponse, summaryResponse] = await Promise.all([
    getTasks(filters),
    request("/reports/summary")
  ]);

  return {
    summary: summaryResponse.data,
    tasks: tasksResponse.data,
    pagination: tasksResponse.pagination
  };
}

// Yeni gorev verisini API'ye JSON olarak gonderir.
function createTask(task) {
  return request("/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task)
  });
}

// Var olan gorevin gonderilen alanlarini API uzerinde gunceller.
function updateTask(taskId, task) {
  return request(`/tasks/${taskId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task)
  });
}

// Gorevi benzersiz kimligi uzerinden API'den siler.
function deleteTask(taskId) {
  return request(`/tasks/${taskId}`, { method: "DELETE" });
}

export { ApiError, createTask, deleteTask, getDashboardData, updateTask };