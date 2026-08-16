// Route veya middleware tarafindan next(error) ile iletilen hatalari tek noktada yanitlar.
function errorHandler(error, request, response, next) {
  const statusCode = error.statusCode || 500;
  const message = statusCode === 500 ? "Sunucuda beklenmeyen bir hata olustu." : error.message;

  // Beklenmeyen sunucu hatalari ayrintili olarak kaydedilir; 4xx hatalari istemci verisidir.
  if (statusCode === 500) {
    console.error(error);
  }

  response.status(statusCode).json({
    message
  });
}

export default errorHandler;