const router = require("express").Router();

const exercisesController = require("../controllers/exercises.js");

router.get("/", exercisesController.getAllExercises);
router.get("/:id", exercisesController.getExerciseById);

router.post("/", exercisesController.createExercise);
router.put("/:id", exercisesController.updateExercise);
router.delete("/:id", exercisesController.deleteExercise);

module.exports = router;