import { Router } from "express";
import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  getTasksByAssignee,
  searchTasks,
  updateTask
} from "../controllers/taskController.js";
import { validateCreateTask, validateUpdateTask } from "../middleware/validateTask.js";

// Router, gorev yonetimi endpointlerini uygulamanin diger route'larindan ayirir.
const router = Router();

// Yeni bir gorev olusturur ve tum gorevleri listeler.
router.route("/").post(validateCreateTask, createTask).get(getTasks);

// Dinamik kimlik route'undan once tanimlanan ozel arama ve sorumlu route'laridir.
router.get("/search", searchTasks);
router.get("/assignee/:assignee", getTasksByAssignee);

// Tek bir gorev uzerindeki okuma, guncelleme ve silme islemlerini yonetir.
router.route("/:id").get(getTaskById).put(validateUpdateTask, updateTask).delete(deleteTask);

export default router;