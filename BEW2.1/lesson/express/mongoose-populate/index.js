const express = require("express")
const mongoose = require("mongoose")
const Blog = require("./models/Blog")
const Comment = require("./models/Comment")

const app = express()
const PORT = 3000

const saveNewBlogError = async () => {
    const newBlogWithError = new Blog({
        title: 123
    })
    newBlogWithError.save()
        .then(() => console.log("Blog post saved!"))
        .catch(e => console.log(e))
}

const findBlogWithError = async () => {
    try{
        const blogWithError = await Blog.findOne({ title: "Non-Existent Articel" })
        console.log(blogWithError)
    }catch(err) {
        console.log(err)
    }
}

const getAllBlog = async () => {                                       // populate will show all your data in your mongodb one
    const blogPost = await Blog.findById("6b21f146f6e8a1e64bb61f3f").populate("comments")
    console.log(blogPost)
}

mongoose
    .connect("mongodb+srv://hwateckalvin26c_db_user:GuTc665MqEjP7SEg@b19-alvin.cmrofd6.mongodb.net/mongoose_population")
    .then(() => {
        console.log("MongoDB Connected")
        app.listen(PORT, () => {
            getAllBlog()
            saveNewBlogError()
            findBlogWithError()
            console.log(`Server is running at http://localhost:${PORT}`)
        })
    })
    .catch((e) => console.log(e))