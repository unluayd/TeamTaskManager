import { Router } from "express";

// Router, uygulamanin genel route tanimlarini moduler tutmak icin kullanilir.
const router = Router();

// Bu endpoint, API sunucusunun istek kabul edip etmedigini hizlica kontrol eder.
router.get("/health", (request, response) => {
  response.status(200).json({
    message: "Team Task Manager API calisiyor.",
    timestamp: new Date().toISOString()
  });
});

export default router;