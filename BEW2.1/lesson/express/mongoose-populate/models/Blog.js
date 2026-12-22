const { Schema, model } = require("mongoose")

const BlogSchema = new Schema({
    title: String,
    author: {
        type: String,
        required: true
    },
    content: String,
    comments: [{
        type: Schema.Types.ObjectId,
        ref: "Comments",
    }]
})
// pre : before save  can cahnge the type data  
BlogSchema.pre("save", function(next){
    console.log("A new blog post is ABOUT to be saved")
    next()
})
// after save cannot save when you after save  example :user change psw 
BlogSchema.post("save", function(next){
    console.log("A new blog post is BEEN to be saved")
    next()
})

const Blog = model("Blog", BlogSchema)

module.exports = Blog