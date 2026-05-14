function errorHandler(err, req, res, next) {
  console.error(err);

  res.status(500).json({
    error: 'Error interno del servidor',
    detalle: 'Ha ocurrido un problema inesperado en la API'
  });
}

module.exports = errorHandler;