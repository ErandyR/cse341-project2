const validateWorkout = (workout) => {
    const errors = [];

    if (!workout.name || workout.name.trim() === '') {
        errors.push('Name is required');
    }

    if (!workout.type || workout.type.trim() === '') {
        errors.push('Type is required');
    }

    if (!workout.date) {
        errors.push('Date is required');
    } else if (isNaN(Date.parse(workout.date))) {
        errors.push('Date must be a valid date');
    }

    if (
        workout.duration === undefined ||
        typeof workout.duration !== 'number' ||
        workout.duration <= 0
    ) {
        errors.push('Duration must be a number greater than 0');
    }

    if (
        workout.caloriesBurned === undefined ||
        typeof workout.caloriesBurned !== 'number' ||
        workout.caloriesBurned < 0
    ) {
        errors.push(
            'Calories burned must be a number greater than or equal to 0'
        );
    }

    const validDifficulties = [
        'Beginner',
        'Intermediate',
        'Advanced',
    ];

    if (!validDifficulties.includes(workout.difficulty)) {
        errors.push(
            'Difficulty must be Beginner, Intermediate, or Advanced'
        );
    }

    if (
        workout.notes !== undefined &&
        typeof workout.notes !== 'string'
    ) {
        errors.push('Notes must be a string');
    }

    if (
        workout.exercises !== undefined &&
        !Array.isArray(workout.exercises)
    ) {
        errors.push('Exercises must be an array');
    }

    return errors;
};

module.exports = {
    validateWorkout,
};