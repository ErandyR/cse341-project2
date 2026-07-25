const mongodb = require("../db/database.js");
const OjectId = require("mongodb").ObjectId;
const { validateExercise } = require("../validators/exercisesValidator.js");

const getAllExercises = async (req, res) => {
    const result = await mongodb
        .getDb()
        .db()
        .collection("exercises")
        .find()
        .toArray()
        .then((exercises) => {
            res.status(200).json(exercises);
        })
        .catch((err) => {
            console.error("Error retrieving exercises:", err);
            res.status(500).json({ message: "Error retrieving exercises", error: err });
        });
};

const getExerciseById = async (req, res) => {
    const exerciseId = req.params.id;
    const result = await mongodb
        .getDb()
        .db()
        .collection("exercises")
        .findOne({ _id: new ObjectId(exerciseId) })
        .then((exercise) => {
            if (!exercise) {
                res.status(404).json({ message: "Exercise not found" });
            } else {
                res.status(200).json(exercise);
            }
        })
        .catch((err) => {
            console.error("Error retrieving exercise:", err);
            res.status(500).json({ message: "Error retrieving exercise", error: err });
        });
};

const createExercise = async (req, res) => {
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
        return res.status(400).json({ message: "Validation failed", errors });
    }
    const response = await mongodb.getDb().db().collection("exercises").insertOne(newExercise);
    if (response.acknowledged) {
        res.status(201).json(response);
    } else {
        res.status(500).json(response.error || 'Some error occurred while creating the exercise.');
    }
};

const updateExercise = async (req, res) => {
    const exerciseId = req.params.id;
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
        return res.status(400).json({ message: "Validation failed", errors });
    }
    const response = await mongodb.getDb().db().collection("exercises").replaceOne({ _id: new ObjectId(exerciseId) }, updatedExercise);
    if (response.modifiedCount > 0) {
        res.status(204).send();
    } else {
        res.status(500).json(response.error || 'Some error occurred while updating the exercise.');
    }
};

const deleteExercise = async (req, res) => {
    const exerciseId = req.params.id;
    const response = await mongodb.getDb().db().collection("exercises").deleteOne({ _id: new ObjectId(exerciseId) });
    if (response.deletedCount > 0) {
        res.status(204).send();
    } else {
        res.status(500).json(response.error || 'Some error occurred while deleting the exercise.');
    }
};

module.exports = {
    getAllExercises,
    getExerciseById,
    createExercise,
    updateExercise,
    deleteExercise
};