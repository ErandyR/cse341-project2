const express = require('express');

const mongodb = require('./db/database.js');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to FitTrack API!!!');
});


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
