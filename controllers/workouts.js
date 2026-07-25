const mongodb = require("../db/database.js");
const ObjectId = require("mongodb").ObjectId;

const getAllWorkouts = (req, res) => {
    mongodb
        .getDb()
        .db()
        .collection("workouts")
        .find()
        .toArray()
        .then((workouts) => {
            res.status(200).json(workouts);
        })
        .catch((err) => {
            console.error("Error retrieving workouts:", err);
            res.status(500).json({ message: "Error retrieving workouts", error: err });
        });
}

const getWorkoutById = (req, res) => {
    const workoutId = req.params.id;
    mongodb
        .getDb()
        .db()
        .collection("workouts")
        .findOne({ _id: new ObjectId(workoutId) })
        .then((workout) => {
            if (!workout) {
                return res.status(404).json({ message: "Workout not found" });
            }
            res.status(200).json(workout);
        })
        .catch((err) => {
            console.error("Error retrieving workout:", err);
            res.status(500).json({ message: "Error retrieving workout", error: err });
        });
};

const createWorkout = (req, res) => {
    const newWorkout = {
        name: req.body.name,
        type: req.body.type,
        date: req.body.date,
        duration: req.body.duration,
        caloriesBurned: req.body.caloriesBurned,
        difficulty: req.body.difficulty,
        notes: req.body.notes,
        exercises: req.body.exercises
    };
    const errors = require('../validators/workoutValidator.js').validateWorkout(newWorkout);
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }
    const response = mongodb.getDb().db().collection("workouts").insertOne(newWorkout);
    if (response.acknowledged) {
        res.status(201).json(response);
    } else {
        res.status(500).json(response.error || 'Some error occurred while creating the contact.');
    }
};

const updateWorkout = (req, res) => {
    const workoutId = req.params.id;
    const updatedWorkout = {
        name: req.body.name,
        type: req.body.type,
        date: req.body.date,
        duration: req.body.duration,
        caloriesBurned: req.body.caloriesBurned,
        difficulty: req.body.difficulty,
        notes: req.body.notes,
        exercises: req.body.exercises
    };
    const errors = require('../validators/workoutValidator.js').validateWorkout(updatedWorkout);
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }
    const response = mongodb.getDb().db().collection("workouts").replaceOne({ _id: new ObjectId(workoutId) }, updatedWorkout);
    if (response.modifiedCount > 0) {
        res.status(204).send();
    } else {
        res.status(500).json(response.error || 'Some error occurred while updating the contact.');
    }
};

const deleteWorkout = (req, res) => {
    const workoutId = req.params.id;
    const response = mongodb.getDb().db().collection("workouts").deleteOne({ _id: new ObjectId(workoutId) });
    if (response.deletedCount > 0) {
        res.status(204).send();
    } else {
        res.status(500).json(response.error || 'Some error occurred while deleting the contact.');
    }
};

module.exports = {
    getAllWorkouts,
    getWorkoutById,
    createWorkout,
    updateWorkout,
    deleteWorkout
};