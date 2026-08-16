// Her HTTP isteginden once calisir ve izlenebilirlik icin temel bilgileri terminale yazar.
function logger(request, response, next) {
  const timestamp = new Date().toISOString();

  console.log(`[${timestamp}] ${request.method} ${request.originalUrl}`);

  // Istek akisini sonraki middleware veya route handler'a devreder.
  next();
}

export default logger;