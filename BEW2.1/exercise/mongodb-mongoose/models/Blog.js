// The long way - 2 lines
// const mongoose = require("mongoose")
// const { Schemah, model } = mongoose

// The schorter way - 1 line
const { Schema, model } = require("mongoose")

const blogSchema = new Schema({
    title: {
        type: String,
        required: true, 
        // required - must type something connot be emtpy becuase put "true"
    },
    // slug - your website upsgtair ulr
    slug: {
        type: String,
        required: true,
        lowercase: true,
        // when you type the name in your data this "lowercase" will automatic let ulr became lowercase
    },
    published: {
        type: Boolean,
        default: false,
    },
    author: {
        type: String,
        required: true,
    },
    content: String,  // You can still just spectify data type if you do not plan to use more advance validation
    tags: [String],
    createdAt: {
        type: Date,
        default: () => Date.now(),
        immutable: true,  
        // immutable - cannot be change
    },
    updatedAt: Date,
    comments: [
        {
            user: String,
            content: String,
            votes: Number,
        },
    ],
});

blogSchema.pre('save', async function(){
    this.updatedAt = Date.now();
})

// Remember - Schema is jsut a ruleset. The one that actully interacts with your database is actully the model
const Blog = model("Blog", blogSchema);
module.exports = Blog;


// Another way you can see these kind of codes
// const mongoose = require("mongoose")
// // Sometimes, people will write their codes like this
// const blogSchema = new mongoose.Schema({
//     title: String,
//     slug: String,
//     published: Boolean,
//     author: String,
//     content: String,
//     tags: [String],
//     createdAt: Date,
//     updatedAt: Date,
//     comments: [{ user: String, content: String, votes: Number }],
// });
// Take note that I use "mongoose.model" here, so the one on top you should use...
// const Blog = mongoose.model('Blog', blogSchema)
// module.exports = Blog
