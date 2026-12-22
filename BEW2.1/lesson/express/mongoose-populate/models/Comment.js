const { Schema, model } = require("mongoose");

const CommentSchema = new Schema({
    user: String,
    content: String,
    votes: Number,
});

const Comment = model("Comments", CommentSchema);

module.exports = Comment;
