const express = require("express");

const router = express.Router();

// Router-Level Middleware
router.use((req, res, next) => {
    console.log("Router-level middleware being exucuted");
    next();
}); // This middleware will only executr if you are accessing a toute in this router.

// Route-Level Middleware
const routeLevelMiddleware = (req, res, next) => {
    console.log("Only /api/user route will see this console log message");
    next();
};

router.get("/user", routeLevelMiddleware, (req, res) => {
    res.send("User Page Route");
});
router.get("/user/:userId", (req, res) => {
    res.send(`User ID: ${req.params.userId}`);
});

module.exports = router;
