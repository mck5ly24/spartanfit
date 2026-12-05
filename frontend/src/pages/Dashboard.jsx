import { useEffect, useState } from 'react';
import { apiRequest } from '../api';

const emptyForm = {
    exercise_name: '',
    muscle_group: '',
    sets: 3,
    reps: 10,
    weight: 0,
    workout_date: new Date().toLocaleDateString('en-CA'),
    notes: ''
};

export default function Dashboard({ user }) {
    const [workouts, setWorkouts] = useState([]);
    const [form, setForm] = useState({ ...emptyForm });
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    async function loadWorkouts() {
        try {
            const data = await apiRequest('/workouts');
            setWorkouts(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadWorkouts();
    }, []);

    function handleChange(e) {
        setForm(previous => ({
            ...previous,
            [e.target.name]: e.target.value
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');

        const workout = {
            ...form,
            sets: Number(form.sets),
            reps: Number(form.reps),
            weight: Number(form.weight)
        };

        try {
            if (editingId) {
                await apiRequest(
                    `/workouts/${editingId}`,
                    'PUT',
                    workout
                );
            } else {
                await apiRequest('/workouts', 'POST', workout);
            }

            setForm({ ...emptyForm });
            setEditingId(null);
            await loadWorkouts();
        } catch (err) {
            setError(err.message);
        }
    }

    function editWorkout(workout) {
        setEditingId(workout.id);

        setForm({
            exercise_name: workout.exercise_name,
            muscle_group: workout.muscle_group,
            sets: workout.sets,
            reps: workout.reps,
            weight: workout.weight,
            workout_date: workout.workout_date.substring(0, 10),
            notes: workout.notes || ''
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async function removeWorkout(id) {
        if (!window.confirm('Delete this workout?')) return;

        try {
            setError('');
            await apiRequest(`/workouts/${id}`, 'DELETE');

            if (editingId === id) {
                setEditingId(null);
                setForm({ ...emptyForm });
            }

            await loadWorkouts();
        } catch (err) {
            setError(err.message);
        }
    }

    const totalSets = workouts.reduce(
        (total, workout) => total + workout.sets, 0
    );

    const totalReps = workouts.reduce(
        (total, workout) => total + workout.sets * workout.reps, 0
    );

    return (
        <main className="dashboard">
            <section className="welcome">
                <p className="eyebrow">YOUR TRAINING DASHBOARD</p>
                <h1>Welcome back, {user.name.split(' ')[0]}.</h1>
                <p>Stay consistent. Track every rep.</p>
            </section>

            <section className="stats-grid" aria-label="Workout statistics">
                <article className="stat-card">
                    <h3>Workout Entries</h3>
                    <strong>{workouts.length}</strong>
                </article>

                <article className="stat-card">
                    <h3>Total Sets</h3>
                    <strong>{totalSets}</strong>
                </article>

                <article className="stat-card">
                    <h3>Total Reps</h3>
                    <strong>{totalReps}</strong>
                </article>
            </section>

            {error && <p className="error" role="alert">{error}</p>}

            <section className="panel">
                <h2>{editingId ? 'Edit Workout' : 'Log a Workout'}</h2>

                <form className="workout-form" onSubmit={handleSubmit}>
                    <label>
                        Exercise Name
                        <input
                            name="exercise_name"
                            value={form.exercise_name}
                            onChange={handleChange}
                            placeholder="Bench Press"
                            maxLength={150}
                            required
                        />
                    </label>

                    <label>
                        Muscle Group
                        <select
                            name="muscle_group"
                            value={form.muscle_group}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select muscle group</option>
                            {[
                                'Chest', 'Back', 'Legs', 'Shoulders',
                                'Arms', 'Abs', 'Calves', 'Cardio', 'Other'
                            ].map(group => (
                                <option key={group}>{group}</option>
                            ))}
                        </select>
                    </label>

                    <label>
                        Sets
                        <input
                            type="number"
                            name="sets"
                            min="1"
                            value={form.sets}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Reps
                        <input
                            type="number"
                            name="reps"
                            min="1"
                            value={form.reps}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Weight (lbs)
                        <input
                            type="number"
                            name="weight"
                            min="0"
                            max="99999.99"
                            step="0.01"
                            value={form.weight}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Date
                        <input
                            type="date"
                            name="workout_date"
                            value={form.workout_date}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label className="full-width">
                        Notes
                        <textarea
                            name="notes"
                            value={form.notes}
                            onChange={handleChange}
                            placeholder="How did your workout go?"
                        />
                    </label>

                    <div className="form-actions full-width">
                        <button type="submit">
                            {editingId ? 'Update Workout' : 'Add Workout'}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                className="secondary-button"
                                onClick={() => {
                                    setEditingId(null);
                                    setForm({ ...emptyForm });
                                }}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </section>

            <section className="panel">
                <h2>Workout History</h2>

                {loading ? (
                    <p role="status">Loading workouts...</p>
                ) : workouts.length === 0 ? (
                    <p>No workouts yet. Log your first workout above.</p>
                ) : (
                    <div className="workout-list">
                        {workouts.map(workout => (
                            <article className="workout-card" key={workout.id}>
                                <div>
                                    <span className="muscle-tag">
                                        {workout.muscle_group}
                                    </span>

                                    <h3>{workout.exercise_name}</h3>

                                    <p>
                                        {workout.sets} sets × {workout.reps} reps
                                        {' • '}
                                        {workout.weight} lbs
                                    </p>

                                    <p>{workout.workout_date.substring(0, 10)}</p>
                                    {workout.notes && <p>{workout.notes}</p>}
                                </div>

                                <div className="workout-actions">
                                    <button onClick={() => editWorkout(workout)}>
                                        Edit
                                    </button>
                                    <button
                                        className="delete-button"
                                        onClick={() => removeWorkout(workout.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}