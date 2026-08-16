import { PRIORITIES, STATUSES } from "../utils/taskValues.js";

// Bir alanin metin oldugunu ve yalnizca bosluklardan olusmadigini kontrol eder.
function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

// Gonderilen oncelik ve durum degerlerinin tanimli seceneklerden biri oldugunu kontrol eder.
function validateTaskValues(body, errors) {
  if (body.priority !== undefined && !PRIORITIES.includes(body.priority)) {
    errors.push("priority low, medium veya high degerlerinden biri olmalidir.");
  }

  if (body.status !== undefined && !STATUSES.includes(body.status)) {
    errors.push("status pending, in-progress veya completed degerlerinden biri olmalidir.");
  }
}

// Yeni gorev olustururken zorunlu alanlarin tam ve gecerli olmasini saglar.
function validateCreateTask(request, response, next) {
  const errors = [];
  const requiredTextFields = ["title", "description", "assignee"];

  requiredTextFields.forEach((fieldName) => {
    if (!isNonEmptyString(request.body[fieldName])) {
      errors.push(`${fieldName} zorunlu ve bos olmayan bir metin olmalidir.`);
    }
  });

  if (request.body.priority === undefined) {
    errors.push("priority zorunludur.");
  }

  validateTaskValues(request.body, errors);

  if (errors.length > 0) {
    return response.status(400).json({
      message: "Gecersiz gorev verisi gonderildi.",
      errors
    });
  }

  return next();
}

// Guncellemede yalnizca gonderilen alanlari dogrular ve bos govdeyi reddeder.
function validateUpdateTask(request, response, next) {
  const errors = [];
  const allowedFields = ["title", "description", "priority", "assignee", "status"];
  const suppliedFields = Object.keys(request.body);

  if (suppliedFields.length === 0) {
    errors.push("Guncellemek icin en az bir alan gonderilmelidir.");
  }

  suppliedFields.forEach((fieldName) => {
    if (!allowedFields.includes(fieldName)) {
      errors.push(`${fieldName} alaninin guncellenmesine izin verilmiyor.`);
    }
  });

  ["title", "description", "assignee"].forEach((fieldName) => {
    if (request.body[fieldName] !== undefined && !isNonEmptyString(request.body[fieldName])) {
      errors.push(`${fieldName} bos olmayan bir metin olmalidir.`);
    }
  });

  validateTaskValues(request.body, errors);

  if (errors.length > 0) {
    return response.status(400).json({
      message: "Gecersiz gorev verisi gonderildi.",
      errors
    });
  }

  return next();
}

export { validateCreateTask, validateUpdateTask };