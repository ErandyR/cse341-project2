const mongodb = require("../db/database.js");
const { ObjectId } = require("mongodb");
const { validateExercise } = require("../validators/exercisesValidator.js");

const getAllExercises = async (req, res) => {
    try {
        const exercises = await mongodb
            .getDb()
            .db()
            .collection("exercises")
            .find()
            .toArray();

        return res.status(200).json(exercises);
    } catch (err) {
        console.error("Error retrieving exercises:", err);

        return res.status(500).json({
            message: "Error retrieving exercises",
            error: err.message
        });
    }
};


const getExerciseById = async (req, res) => {
    try {
        const exerciseId = req.params.id;

        if (!ObjectId.isValid(exerciseId)) {
            return res.status(400).json({
                message: "Invalid exercise ID"
            });
        }

        const exercise = await mongodb
            .getDb()
            .db()
            .collection("exercises")
            .findOne({
                _id: new ObjectId(exerciseId)
            });

        if (!exercise) {
            return res.status(404).json({
                message: "Exercise not found"
            });
        }

        return res.status(200).json(exercise);

    } catch (err) {
        console.error("Error retrieving exercise:", err);

        return res.status(500).json({
            message: "Error retrieving exercise",
            error: err.message
        });
    }
};


const createExercise = async (req, res) => {
    try {
        const newExercise = {
            name: req.body.name,
            category: req.body.category,
            muscleGroup: req.body.muscleGroup,
            equipment: req.body.equipment,
            difficulty: req.body.difficulty,
            description: req.body.description,
            instructions: req.body.instructions,
            sets: req.body.sets,
            repetitions: req.body.repetitions
        };

        const errors = validateExercise(newExercise);

        if (errors.length > 0) {
            return res.status(400).json({
                message: "Validation failed",
                errors
            });
        }

        const response = await mongodb
            .getDb()
            .db()
            .collection("exercises")
            .insertOne(newExercise);

        if (response.acknowledged) {
            return res.status(201).json({
                message: "Exercise created successfully",
                exerciseId: response.insertedId
            });
        }

        return res.status(500).json({
            message: "Some error occurred while creating the exercise."
        });

    } catch (err) {
        console.error("Error creating exercise:", err);

        return res.status(500).json({
            message: "Error creating exercise",
            error: err.message
        });
    }
};


const updateExercise = async (req, res) => {
    try {
        const exerciseId = req.params.id;

        if (!ObjectId.isValid(exerciseId)) {
            return res.status(400).json({
                message: "Invalid exercise ID"
            });
        }

        const updatedExercise = {
            name: req.body.name,
            category: req.body.category,
            muscleGroup: req.body.muscleGroup,
            equipment: req.body.equipment,
            difficulty: req.body.difficulty,
            description: req.body.description,
            instructions: req.body.instructions,
            sets: req.body.sets,
            repetitions: req.body.repetitions
        };

        const errors = validateExercise(updatedExercise);

        if (errors.length > 0) {
            return res.status(400).json({
                message: "Validation failed",
                errors
            });
        }

        const response = await mongodb
            .getDb()
            .db()
            .collection("exercises")
            .replaceOne(
                {
                    _id: new ObjectId(exerciseId)
                },
                updatedExercise
            );

        if (response.matchedCount === 0) {
            return res.status(404).json({
                message: "Exercise not found"
            });
        }

        return res.status(204).send();

    } catch (err) {
        console.error("Error updating exercise:", err);

        return res.status(500).json({
            message: "Error updating exercise",
            error: err.message
        });
    }
};


const deleteExercise = async (req, res) => {
    try {
        const exerciseId = req.params.id;

        if (!ObjectId.isValid(exerciseId)) {
            return res.status(400).json({
                message: "Invalid exercise ID"
            });
        }

        const response = await mongodb
            .getDb()
            .db()
            .collection("exercises")
            .deleteOne({
                _id: new ObjectId(exerciseId)
            });

        if (response.deletedCount === 0) {
            return res.status(404).json({
                message: "Exercise not found"
            });
        }

        return res.status(204).send();

    } catch (err) {
        console.error("Error deleting exercise:", err);

        return res.status(500).json({
            message: "Error deleting exercise",
            error: err.message
        });
    }
};


module.exports = {
    getAllExercises,
    getExerciseById,
    createExercise,
    updateExercise,
    deleteExercise
};