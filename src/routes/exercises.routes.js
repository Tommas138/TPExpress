// src/routes/exercises.routes.js
const { Router } = require('express');
const exercisesController = require('../controllers/exercises.controller');
const { protectRoute } = require('../middlewares/auth.middleware');

const router = Router();

// Leer es público; crear, modificar y eliminar requieren sesión (protectRoute)

// Ruta base (Español o por defecto) y creación
router.get('/', exercisesController.getAllExercises);
router.post('/', protectRoute, exercisesController.createExercise);

// NUEVA RUTA: Filtrar traducciones por idioma (/lang/en, /lang/es, etc.)
router.get('/lang/:lang', exercisesController.getExercisesByLanguage);

// Rutas que requieren un ID específico en la URL (van abajo para no interferir)
router.get('/:id', exercisesController.getExerciseById);
router.put('/:id', protectRoute, exercisesController.updateExercise);
router.delete('/:id', protectRoute, exercisesController.deleteExercise);

module.exports = router;