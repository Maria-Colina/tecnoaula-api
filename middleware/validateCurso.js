function validateCurso(req, res, next) {
  const { nombre, descripcion, duracion, nivel, precio } = req.body;

  if (!nombre || !descripcion || !duracion) {
    return res.status(400).json({
      error: 'Los campos nombre, descripcion y duracion son obligatorios'
    });
  }

  const nivelesValidos = ['Inicial', 'Intermedio', 'Avanzado'];

  if (nivel && !nivelesValidos.includes(nivel)) {
    return res.status(400).json({
      error: 'El nivel debe ser Inicial, Intermedio o Avanzado'
    });
  }

  if (precio !== undefined && (isNaN(precio) || precio < 0)) {
    return res.status(400).json({
      error: 'El precio debe ser un número válido'
    });
  }

  next();
}

module.exports = validateCurso;