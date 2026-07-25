const express = require('express');
const bodyParser = require('body-parser');
const mongodb = require('./db/database.js');
const workoutRoutes = require('./routes/workouts.js');

const app = express();
app.use(bodyParser.json());
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    next();
});
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to the FitTrack API!');
});

app.use('/', require('./routes'));
app.use('/api/workouts', workoutRoutes);


mongodb.initDb((err) => {
    if (err) {
        console.log(err);
    }
    else {

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    }
});
