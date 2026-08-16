import { createHttpError } from "./httpError.js";
import { PRIORITIES, STATUSES } from "./taskValues.js";

// Sorgu parametresindeki sayisal degeri pozitif tam sayiya cevirir.
function parsePositiveInteger(value, parameterName, defaultValue) {
  if (value === undefined) {
    return defaultValue;
  }

  const parsedValue = Number(value);

  if (!Number.isInteger(parsedValue) || parsedValue < 1) {
    throw createHttpError(400, `${parameterName} pozitif bir tam sayi olmalidir.`);
  }

  return parsedValue;
}

// Filtreleme, siralama ve sayfalama sonucunu istemcinin kullanacagi ortak bicimde dondurur.
function queryTasks(tasks, query) {
  const { status, priority, assignee, sort, order = "asc" } = query;
  const page = parsePositiveInteger(query.page, "page", 1);
  const limit = parsePositiveInteger(query.limit, "limit", 10);

  if (status && !STATUSES.includes(status)) {
    throw createHttpError(400, "status gecersiz bir deger iceriyor.");
  }

  if (priority && !PRIORITIES.includes(priority)) {
    throw createHttpError(400, "priority gecersiz bir deger iceriyor.");
  }

  if (!["asc", "desc"].includes(order)) {
    throw createHttpError(400, "order asc veya desc olmalidir.");
  }

  const allowedSortFields = ["createdAt", "updatedAt", "title", "priority", "status"];

  if (sort && !allowedSortFields.includes(sort)) {
    throw createHttpError(400, "sort desteklenmeyen bir alan iceriyor.");
  }

  let filteredTasks = [...tasks];

  if (status) {
    filteredTasks = filteredTasks.filter((task) => task.status === status);
  }

  if (priority) {
    filteredTasks = filteredTasks.filter((task) => task.priority === priority);
  }

  if (assignee) {
    const normalizedAssignee = assignee.trim().toLocaleLowerCase("tr-TR");
    filteredTasks = filteredTasks.filter(
      (task) => task.assignee.toLocaleLowerCase("tr-TR") === normalizedAssignee
    );
  }

  if (sort) {
    filteredTasks.sort((firstTask, secondTask) => {
      const firstValue = String(firstTask[sort]).toLocaleLowerCase("tr-TR");
      const secondValue = String(secondTask[sort]).toLocaleLowerCase("tr-TR");
      const comparison = firstValue.localeCompare(secondValue, "tr-TR");

      return order === "desc" ? -comparison : comparison;
    });
  }

  const totalItems = filteredTasks.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / limit));
  const startIndex = (page - 1) * limit;

  return {
    data: filteredTasks.slice(startIndex, startIndex + limit),
    pagination: {
      page,
      limit,
      totalItems,
      totalPages
    }
  };
}

export { queryTasks };