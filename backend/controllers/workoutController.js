const Workout = require('../models/workoutModel');

function validateWorkout(workout) {
    const {
        exercise_name, muscle_group, sets,
        reps, weight, workout_date
    } = workout;

    return (
        typeof exercise_name === 'string' &&
        exercise_name.trim().length > 0 &&
        exercise_name.length <= 150 &&
        typeof muscle_group === 'string' &&
        muscle_group.trim().length > 0 &&
        muscle_group.length <= 100 &&
        Number.isInteger(sets) && sets > 0 &&
        Number.isInteger(reps) && reps > 0 &&
        typeof weight === 'number' &&
        weight >= 0 && weight <= 99999.99 &&
        typeof workout_date === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(workout_date) &&
        !isNaN(Date.parse(workout_date))
    );
}

async function getWorkouts(req, res) {
    try {
        const workouts = await Workout.getWorkouts(req.user.id);
        res.status(200).json(workouts);
    } catch (error) {
        res.status(500).json({
            message: 'Failed to retrieve workouts'
        });
    }
}

async function getWorkoutById(req, res) {
    try {
        const workout = await Workout.getWorkoutById(
            req.params.id,
            req.user.id
        );

        if (!workout) {
            return res.status(404).json({
                message: 'Workout not found'
            });
        }

        res.status(200).json(workout);
    } catch (error) {
        res.status(500).json({
            message: 'Failed to retrieve workout'
        });
    }
}

async function createWorkout(req, res) {
    try {
        if (!validateWorkout(req.body)) {
            return res.status(400).json({
                message: 'Invalid workout information'
            });
        }

        const workout = await Workout.createWorkout(
            req.user.id,
            req.body
        );

        res.status(201).json(workout);
    } catch (error) {
        res.status(500).json({
            message: 'Failed to create workout'
        });
    }
}

async function updateWorkout(req, res) {
    try {
        if (!validateWorkout(req.body)) {
            return res.status(400).json({
                message: 'Invalid workout information'
            });
        }

        const workout = await Workout.updateWorkout(
            req.params.id,
            req.user.id,
            req.body
        );

        if (!workout) {
            return res.status(404).json({
                message: 'Workout not found'
            });
        }

        res.status(200).json(workout);
    } catch (error) {
        res.status(500).json({
            message: 'Failed to update workout'
        });
    }
}

async function deleteWorkout(req, res) {
    try {
        const workout = await Workout.deleteWorkout(
            req.params.id,
            req.user.id
        );

        if (!workout) {
            return res.status(404).json({
                message: 'Workout not found'
            });
        }

        res.status(200).json({
            message: 'Workout deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Failed to delete workout'
        });
    }
}

module.exports = {
    getWorkouts,
    getWorkoutById,
    createWorkout,
    updateWorkout,
    deleteWorkout
};