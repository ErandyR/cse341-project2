const validateExercise = (exercise) => {
    const errors = [];

    if (!exercise.name || typeof exercise.name !== 'string' || exercise.name.trim() === '') {
        errors.push('Name is required and must be a string');
    }

    if (!exercise.category || typeof exercise.category !== 'string') {
        errors.push('Category is required and must be a string');
    }

    if (!exercise.muscleGroup || typeof exercise.muscleGroup !== 'string') {
        errors.push('Muscle group is required and must be a string');
    }

    if (!exercise.equipment || typeof exercise.equipment !== 'string') {
        errors.push('Equipment is required and must be a string');
    }

    const validDifficulties = [
        'Beginner',
        'Intermediate',
        'Advanced',
    ];

    if (!validDifficulties.includes(exercise.difficulty)) {
        errors.push(
            'Difficulty must be Beginner, Intermediate, or Advanced'
        );
    }

    if (
        !exercise.description ||
        typeof exercise.description !== 'string'
    ) {
        errors.push('Description is required and must be a string');
    }

    if (
        !exercise.instructions ||
        !Array.isArray(exercise.instructions) ||
        exercise.instructions.length === 0
    ) {
        errors.push(
            'Instructions are required and must be a non-empty array'
        );
    }

    if (
        exercise.sets === undefined ||
        typeof exercise.sets !== 'number' ||
        exercise.sets <= 0
    ) {
        errors.push('Sets must be a number greater than 0');
    }

    if (
        exercise.repetitions === undefined ||
        typeof exercise.repetitions !== 'number' ||
        exercise.repetitions <= 0
    ) {
        errors.push('Repetitions must be a number greater than 0');
    }

    return errors;
};

module.exports = {
    validateExercise,
};