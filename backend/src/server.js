import dotenv from "dotenv";

// Ortam degiskenlerini app yapilandirilmadan once yukler.
dotenv.config();

import app from "./app.js";

// Ortam dosyasindaki port yoksa gelistirme icin guvenli varsayilan port kullanilir.
const port = Number(process.env.PORT) || 5000;

// HTTP sunucusunu baslatir ve erisilebilir adresi terminale yazar.
app.listen(port, () => {
  console.log(`Team Task Manager API http://localhost:${port} adresinde calisiyor.`);
});