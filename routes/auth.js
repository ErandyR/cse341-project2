const router = require("express").Router();
const passport = require("../config/passport");

// Login with GitHub
router.get(
    "/github",
    passport.authenticate("github", {
        scope: ["user:email"]
    })
);

// GitHub callback
router.get(
    "/github/callback",
    passport.authenticate("github", {
        failureRedirect: "/auth/login"
    }),
    (req, res) => {
        res.status(200).json({
            message: "Successfully authenticated with GitHub",
            user: req.user
        });
    }
);

// Logout
router.get("/logout", (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }

        res.status(200).json({
            message: "Successfully logged out"
        });
    });
});

// Check current user
router.get("/user", (req, res) => {
    if (!req.isAuthenticated()) {
        return res.status(401).json({
            message: "You are not authenticated"
        });
    }

    res.status(200).json({
        user: req.user
    });
});

module.exports = router;