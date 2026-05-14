# API REST - TecnoAula Formación

## Descripción

API REST desarrollada con Node.js y Express para la gestión de cursos formativos.

---

# Tecnologías utilizadas

- Node.js
- Express
- CORS
- dotenv
- Nodemon

---

# URL base

```bash
http://localhost:3000
```

---

# Endpoints disponibles

## Comprobar API

### GET /

Comprueba que la API funciona correctamente.

### Respuesta

```json
{
  "mensaje": "API de TecnoAula Formación funcionando correctamente"
}
```

---

## Obtener todos los cursos

### GET /api/cursos

Obtiene el listado completo de cursos.

---

## Obtener un curso por ID

### GET /api/cursos/:id

Ejemplo:

```bash
GET /api/cursos/1
```

---

## Crear un curso

### POST /api/cursos

### Body JSON

```json
{
  "nombre": "Curso de redes",
  "descripcion": "Introducción a redes",
  "duracion": "40 horas",
  "nivel": "Intermedio",
  "precio": 180
}
```

---

## Actualizar un curso

### PUT /api/cursos/:id

Ejemplo:

```bash
PUT /api/cursos/2
```

---

## Eliminar un curso

### DELETE /api/cursos/:id

Ejemplo:

```bash
DELETE /api/cursos/2
```

---

# Funcionalidades añadidas

- Validación de datos
- Middleware de errores
- Búsqueda por nombre
- Filtro por nivel
- Variables de entorno
- Estructura profesional de proyecto
- Uso de CORS
- Respuestas JSON organizadas

---

# Autor

María Colina