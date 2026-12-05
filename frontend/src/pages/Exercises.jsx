import { useEffect, useState } from 'react';
import { apiRequest } from '../api';

export default function Exercises() {
    const [exercises, setExercises] = useState([]);
    const [search, setSearch] = useState('');
    const [group, setGroup] = useState('All');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedExercise, setSelectedExercise] = useState(null);

    useEffect(() => {
        async function loadExercises() {
            try {
                const data = await apiRequest('/exercises');
                setExercises(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        loadExercises();
    }, []);

    const groups = [
        'All',
        ...new Set(exercises.map(exercise => exercise.muscle_group))
    ];

    const filteredExercises = exercises.filter(exercise =>
        exercise.name.toLowerCase().includes(search.toLowerCase()) &&
        (group === 'All' || exercise.muscle_group === group)
    );

    return (
        <main className="dashboard">
            <section className="welcome">
                <p className="eyebrow">DISCOVER YOUR NEXT WORKOUT</p>
                <h1>Exercise Library</h1>
                <p>Explore exercises and build your training routine.</p>
            </section>

            <section className="panel">
                <div className="exercise-filters">
                    <label>
                        Search Exercises
                        <input
                            type="search"
                            placeholder="Search exercises..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </label>

                    <label>
                        Muscle Group
                        <select
                            value={group}
                            onChange={e => setGroup(e.target.value)}
                        >
                            {groups.map(item => (
                                <option key={item}>{item}</option>
                            ))}
                        </select>
                    </label>
                </div>

                {error && <p className="error" role="alert">{error}</p>}

                {selectedExercise && (
                    <section className="exercise-details">
                        <span className="muscle-tag">
                            {selectedExercise.muscle_group}
                        </span>

                        <h2>{selectedExercise.name}</h2>

                        <h3>Equipment</h3>
                        <p>{selectedExercise.equipment}</p>

                        <h3>Instructions</h3>
                        <p>{selectedExercise.instructions}</p>

                        <button onClick={() => setSelectedExercise(null)}>
                            Close Details
                        </button>
                    </section>
                )}

                {loading ? (
                    <p role="status">Loading exercises...</p>
                ) : (
                    <>
                        <p>{filteredExercises.length} exercises found</p>

                        <div className="exercise-grid">
                            {filteredExercises.map(exercise => (
                                <article
                                    className="exercise-card"
                                    key={exercise.id}
                                >
                                    <span className="muscle-tag">
                                        {exercise.muscle_group}
                                    </span>

                                    <h3>{exercise.name}</h3>

                                    <p>{exercise.equipment}</p>

                                    <button onClick={() => setSelectedExercise(exercise)}>
                                        View Exercise
                                    </button>
                                </article>
                            ))}
                        </div>

                        {filteredExercises.length === 0 && (
                            <p>No exercises found.</p>
                        )}
                    </>
                )}

                <p className="attribution">
                    Exercise data provided by{' '}
                    <a
                        href="https://wger.de"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        wger
                    </a>.
                </p>
            </section>
        </main>
    );
}