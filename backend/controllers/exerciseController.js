async function getExercises(req, res) {
    try {
        const response = await fetch(
            'https://wger.de/api/v2/exerciseinfo/?limit=50',
            { signal: AbortSignal.timeout(15000) }
        );

        if (!response.ok) {
            throw new Error('External API failed');
        }

        const data = await response.json();

        const exercises = data.results.map(exercise => {
            const english = exercise.translations?.find(
                translation => translation.language === 2
            );

            return {
                id: exercise.id,
                name: english?.name,
                muscle_group: exercise.category?.name || 'Other',
                equipment: exercise.equipment?.map(item => item.name)
                    .join(', ') || 'None specified',
                instructions: english?.description
                    ?.replace(/<[^>]*>/g, ' ')
                    .replace(/\s+/g, ' ')
                    .trim() || 'No instructions available.',
                source: `https://wger.de/api/v2/exerciseinfo/${exercise.id}/`
            };
        }).filter(exercise => exercise.name);

        res.status(200).json(exercises);

    } catch (error) {
        console.error(error.message);

        res.status(502).json({
            message: 'Unable to retrieve exercises'
        });
    }
}

module.exports = { getExercises };