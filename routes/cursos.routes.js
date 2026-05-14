const express = require('express');
const router = express.Router();

const {
  obtenerCursos,
  obtenerCursoPorId,
  crearCurso,
  actualizarCurso,
  eliminarCurso
} = require('../controllers/cursos.controller');

const validateCurso = require('../middleware/validateCurso');

router.get('/', obtenerCursos);
router.get('/:id', obtenerCursoPorId);
router.post('/', validateCurso, crearCurso);
router.put('/:id', validateCurso, actualizarCurso);
router.delete('/:id', eliminarCurso);

module.exports = router;