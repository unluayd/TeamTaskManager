import { Router } from "express";
import {
  getCompletedReport,
  getPendingReport,
  getSummaryReport
} from "../controllers/reportController.js";

// Router, raporlama endpointlerini gorev yonetimi endpointlerinden ayirir.
const router = Router();

// Tamamlanan, bekleyen ve genel ozet raporlarini yayinlar.
router.get("/completed", getCompletedReport);
router.get("/pending", getPendingReport);
router.get("/summary", getSummaryReport);

export default router;