import cors from "cors";
import express from "express";
import healthRoutes from "./routes/healthRoutes.js";
import errorHandler from "./middleware/errorHandler.js";
import logger from "./middleware/logger.js";
import reportRoutes from "./routes/reportRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

// Express uygulama nesnesi, route ve middleware yapilandirmalarinin merkezidir.
const app = express();

// JSON istek govdelerini JavaScript nesnesine donusturur.
app.use(express.json());

// Frontend uygulamasinin localhost veya 127.0.0.1 gelistirme adresinden API'ye erismesine izin verir.
app.use(
  cors({
    origin: [
      process.env.CLIENT_URL || "http://localhost:5173",
      "http://127.0.0.1:5173"
    ]
  })
);

// Her istegi route handler'larindan once kayda alir.
app.use(logger);

// API'nin calisma durumunu bildiren route grubu bu temel yol altinda yayinlanir.
app.use("/api", healthRoutes);

// Gorev olusturma, listeleme, detay, guncelleme ve silme endpointlerini yayinlar.
app.use("/api/tasks", taskRoutes);

// Gorev sayilari ve dagilimlari icin raporlama endpointlerini yayinlar.
app.use("/api/reports", reportRoutes);

// Henuz tanimlanmamis endpointler icin tutarli bir 404 JSON yaniti dondurur.
app.use((request, response) => {
  response.status(404).json({
    message: "Istenen endpoint bulunamadi."
  });
});

// Route katmanindan iletilen beklenmeyen ve istek hatalarini tek bicimde yanitlar.
app.use(errorHandler);

export default app;