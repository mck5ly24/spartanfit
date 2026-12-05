const express = require('express');
const Workout = require('../controllers/workoutController');
const authenticateToken = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authenticateToken);

router.get('/', Workout.getWorkouts);
router.get('/:id', Workout.getWorkoutById);
router.post('/', Workout.createWorkout);
router.put('/:id', Workout.updateWorkout);
router.delete('/:id', Workout.deleteWorkout);

module.exports = router;