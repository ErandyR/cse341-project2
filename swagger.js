const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        title: 'FitTrack API',
        description: 'A RESTful API for managing workouts and exercises'
    },
    host: 'localhost:3000',
    schemes: ['http'],
    definitions: {
        Workout: {
            name: 'Morning Strength Workout',
            type: 'Strength',
            date: '2026-07-25',
            duration: 60,
            caloriesBurned: 450,
            difficulty: 'Intermediate',
            notes: 'Focused on upper body strength',
            exercises: [
                'Push-ups',
                'Bench Press',
                'Shoulder Press'
            ]
        },
        Exercise: {
            name: 'Bench Press',
            category: 'Strength',
            muscleGroup: 'Chest',
            equipment: 'Barbell',
            difficulty: 'Intermediate',
            description: 'A compound exercise that targets the chest muscles.',
            instructions: [
                'Lie on the bench.',
                'Grip the bar slightly wider than shoulder width.',
                'Lower the bar to your chest.',
                'Push the bar back to the starting position.'
            ],
            sets: 3,
            repetitions: 10
        }
    }
};

const outputFile = './swagger.json';
const endpointsFiles = ['./server.js'];

swaggerAutogen(outputFile, endpointsFiles, doc);