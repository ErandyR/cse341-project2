const router = require('express').Router();

router.use("/", require("./swagger"));

router.get("/", (req, res) => {
    // #swagger tags = ['Hello World']
    res.send("FitTrack API is running!");
});

router.use("/auth", require("./auth"));

router.use("/workouts", require("./workouts"));
router.use("/exercises", require("./exercises"));

module.exports = router;