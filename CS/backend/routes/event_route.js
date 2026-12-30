const express = require("express");

const event_controllers = require("../controllers/event_controller");

const router = express.Router();

router.use(express.json());

router.get("/", event_controllers.getAllEvents);

router.get("/:id", event_controllers.getEventsById);

router.post("/", event_controllers.createEvent);

router.put("/:id", event_controllers.updateEvent);

router.delete("/:id", event_controllers.deleteEvent);

module.exports = router;
