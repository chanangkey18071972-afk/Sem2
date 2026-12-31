const Event = require("../models/Event");
const Venue = require("../models/Venue");

exports.getAllEvents = async (req, res) => {
    try {
        const { category, venue, from, to } = req.query;
        const requestQuery = {};
        if (category !== undefined) {
            requestQuery.category = category;
        }
        if (venue !== undefined) {
            requestQuery.venue = venue;
        }
        if (from !== undefined || to !== undefined) {
            requestQuery.date = {};
            if (from !== undefined) {
                requestQuery.date.$gte = from;
            }
            if (to !== undefined) {
                requestQuery.date.$lte = to;
            }
        }
        const allEvents = await Event.find(requestQuery).populate("venue");
        res.json(allEvents);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.getEventsById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id).populate("venue");
        if (!event) {
            return res.status(404).json({ error: "Event not found" });
        }
        res.json(event);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.createEvent = async (req, res) => {
    try {
        const { venue } = req.body;
        const existingVenue = await Venue.findById(venue);

        if (!existingVenue) {
            return res.status(404).json({ error: "Venue not found" });
        }
        const newEvent = new Event(req.body);
        await newEvent.save();
        await newEvent.populate("venue");

        res.status(201).json(newEvent);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.updateEvent = async (req, res) => {
    try {
        const eventId = req.params.id;
        const event = await Event.findById(eventId);
        if (!event) {
            return res.status(404).json({ error: "Event not found" });
        }
        const { title, description, category, date, price, venue: venueId } = req.body;

        if (title !== undefined) event.title = title;
        if (description !== undefined) event.description = description;
        if (category !== undefined) event.category = category;
        if (date !== undefined) event.date = date;
        if (price !== undefined) event.price = price;

        if (venueId !== undefined) {
            const existingVenue = await Venue.findById(venueId);
            if (!existingVenue) {
                return res.status(404).json({
                    error: "Venue not found",
                });
            }
            event.venue = venueId;
        }
        await event.save();
        await event.populate("venue");
        res.json(event);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.deleteEvent = async (req, res) => {
    try {
        const eventId = req.params.id;
        const event = await Event.findByIdAndDelete(eventId);
        if (!event) {
            return res.status(404).json({
                error: "Event not found",
            });
        }
        const existingEvent = await Event.find();
        res.json({
            message: "Event Deleted",
            deletedEvent: event,
            existingEvent: existingEvent,
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};
