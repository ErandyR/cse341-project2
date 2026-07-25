const router = require('express').Router();

router.use("/swagger", require("./swagger"));

router.get("/", (req, res) => {
    // #swagger tags = ['Hello World']
    res.send("FitTrack API is running! Use /swagger/api-docs to view the API documentation.");
});

router.use("/workouts", require("./workouts"));

module.exports = router;