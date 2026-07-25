const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        title: 'FitTrack API',
        description: 'A simple API to manage workouts'
    },
    host: 'localhost:3000',
    schemes: ['http', 'https'],
};

const outputFile = './swagger.json';
const endpointsFiles = ['./server.js'];

swaggerAutogen(outputFile, endpointsFiles, doc);