const express = require("express");
const user_controller = require("../controllers/user_controller");
const auth = require("../middlewares/auth")

const router = express.Router();

router.use(express.json())

router.get("/me", auth, user_controller.me)
// Inside auth (which is the default function inside your auth_.js file), you use next() ->
// To trigger it and go to the next function, which is user_controller.me

router.post("/register", user_controller.register);
router.post("/login", user_controller.login);

module.exports = router;
