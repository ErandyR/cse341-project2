const mongodb = require("../db/database.js");
const { ObjectId } = require("mongodb");
const { validateWorkout } = require("../validators/workoutValidator.js");


const getAllWorkouts = async (req, res) => {
    try {
        const workouts = await mongodb
            .getDb()
            .db()
            .collection("workouts")
            .find()
            .toArray();

        return res.status(200).json(workouts);

    } catch (err) {
        console.error("Error retrieving workouts:", err);

        return res.status(500).json({
            message: "Error retrieving workouts",
            error: err.message
        });
    }
};


const getWorkoutById = async (req, res) => {
    try {
        const workoutId = req.params.id;

        if (!ObjectId.isValid(workoutId)) {
            return res.status(400).json({
                message: "Invalid workout ID"
            });
        }

        const workout = await mongodb
            .getDb()
            .db()
            .collection("workouts")
            .findOne({
                _id: new ObjectId(workoutId)
            });

        if (!workout) {
            return res.status(404).json({
                message: "Workout not found"
            });
        }

        return res.status(200).json(workout);

    } catch (err) {
        console.error("Error retrieving workout:", err);

        return res.status(500).json({
            message: "Error retrieving workout",
            error: err.message
        });
    }
};


const createWorkout = async (req, res) => {
    try {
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

        const errors = validateWorkout(newWorkout);

        if (errors.length > 0) {
            return res.status(400).json({
                message: "Validation failed",
                errors
            });
        }

        const response = await mongodb
            .getDb()
            .db()
            .collection("workouts")
            .insertOne(newWorkout);

        if (response.acknowledged) {
            return res.status(201).json({
                message: "Workout created successfully",
                workoutId: response.insertedId
            });
        }

        return res.status(500).json({
            message: "Some error occurred while creating the workout."
        });

    } catch (err) {
        console.error("Error creating workout:", err);

        return res.status(500).json({
            message: "Error creating workout",
            error: err.message
        });
    }
};


const updateWorkout = async (req, res) => {
    try {
        const workoutId = req.params.id;

        if (!ObjectId.isValid(workoutId)) {
            return res.status(400).json({
                message: "Invalid workout ID"
            });
        }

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

        const errors = validateWorkout(updatedWorkout);

        if (errors.length > 0) {
            return res.status(400).json({
                message: "Validation failed",
                errors
            });
        }

        const response = await mongodb
            .getDb()
            .db()
            .collection("workouts")
            .replaceOne(
                {
                    _id: new ObjectId(workoutId)
                },
                updatedWorkout
            );

        if (response.matchedCount === 0) {
            return res.status(404).json({
                message: "Workout not found"
            });
        }

        return res.status(204).send();

    } catch (err) {
        console.error("Error updating workout:", err);

        return res.status(500).json({
            message: "Error updating workout",
            error: err.message
        });
    }
};


const deleteWorkout = async (req, res) => {
    try {
        const workoutId = req.params.id;

        if (!ObjectId.isValid(workoutId)) {
            return res.status(400).json({
                message: "Invalid workout ID"
            });
        }

        const response = await mongodb
            .getDb()
            .db()
            .collection("workouts")
            .deleteOne({
                _id: new ObjectId(workoutId)
            });

        if (response.deletedCount === 0) {
            return res.status(404).json({
                message: "Workout not found"
            });
        }

        return res.status(204).send();

    } catch (err) {
        console.error("Error deleting workout:", err);

        return res.status(500).json({
            message: "Error deleting workout",
            error: err.message
        });
    }
};


module.exports = {
    getAllWorkouts,
    getWorkoutById,
    createWorkout,
    updateWorkout,
    deleteWorkout
};