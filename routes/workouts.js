const router = require('express').Router();

const workoutsController = require('../controllers/workouts.js');
const { ensureAuthenticated } = require("../middleware/auth.js");

router.get('/', workoutsController.getAllWorkouts);
router.get('/:id', workoutsController.getWorkoutById);

router.post('/', ensureAuthenticated, workoutsController.createWorkout);
router.put('/:id', ensureAuthenticated, workoutsController.updateWorkout);
router.delete('/:id', ensureAuthenticated, workoutsController.deleteWorkout);

module.exports = router;