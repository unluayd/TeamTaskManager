// Merkezi hata middleware'inin HTTP durum kodunu okuyabilmesi icin hata nesnesi olusturur.
function createHttpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;

  return error;
}

export { createHttpError };