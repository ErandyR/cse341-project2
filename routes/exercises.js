const router = require("express").Router();

const exercisesController = require("../controllers/exercises.js");
const { ensureAuthenticated } = require("../middleware/auth.js");

router.get("/", exercisesController.getAllExercises);
router.get("/:id", exercisesController.getExerciseById);

router.post("/", ensureAuthenticated, exercisesController.createExercise);
router.put("/:id", ensureAuthenticated, exercisesController.updateExercise);
router.delete("/:id", ensureAuthenticated, exercisesController.deleteExercise);

module.exports = router;