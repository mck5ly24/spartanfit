const pool = require('../config/db');

async function getWorkouts(userId) {
    const result = await pool.query(
        `SELECT * FROM workouts
         WHERE user_id = $1
         ORDER BY workout_date DESC, id DESC`,
        [userId]
    );

    return result.rows;
}

async function getWorkoutById(id, userId) {
    const result = await pool.query(
        `SELECT * FROM workouts
         WHERE id = $1 AND user_id = $2`,
        [id, userId]
    );

    return result.rows[0];
}

async function createWorkout(userId, workout) {
    const {
        exercise_name, muscle_group, sets,
        reps, weight, workout_date, notes
    } = workout;

    const result = await pool.query(
        `INSERT INTO workouts 
         (user_id, exercise_name, muscle_group, sets,
          reps, weight, workout_date, notes)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING *`,
        [userId, exercise_name, muscle_group, sets,
         reps, weight, workout_date, notes]
    );

    return result.rows[0];
}

async function updateWorkout(id, userId, workout) {
    const {
        exercise_name, muscle_group, sets,
        reps, weight, workout_date, notes
    } = workout;

    const result = await pool.query(
        `UPDATE workouts
         SET exercise_name = $1, muscle_group = $2,
             sets = $3, reps = $4, weight = $5,
             workout_date = $6, notes = $7
         WHERE id = $8 AND user_id = $9
         RETURNING *`,
        [exercise_name, muscle_group, sets,
         reps, weight, workout_date, notes, id, userId]
    );

    return result.rows[0];
}

async function deleteWorkout(id, userId) {
    const result = await pool.query(
        `DELETE FROM workouts
         WHERE id = $1 AND user_id = $2
         RETURNING *`,
        [id, userId]
    );

    return result.rows[0];
}

module.exports = {
    getWorkouts,
    getWorkoutById,
    createWorkout,
    updateWorkout,
    deleteWorkout
};