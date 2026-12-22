const mongoose = require("mongoose");
const Blog = require("./models/Blog");

mongoose
    .connect("mongodb+srv://hwateckalvin26c_db_user:GuTc665MqEjP7SEg@b19-alvin.cmrofd6.mongodb.net/mongoose-blog")
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log(err));

const saveNewBlog = async () => {
    const article = new Blog({
        title: "Awesome Post!",
        slug: "awesome-post",
        published: true,
        author: "Test author",
        content: "This is the best post ever",
        tags: ["featured", "announcement"],
    });
    await article.save();
};

const getAllBlogs = async () => {
    const allArticles = await Blog.find({})
    console.log(allArticles)
}

const getOneBlogs = async () => {   
    const firstArticle = await Blog.findOne({});
    console.log(firstArticle);
};

const getOneBlogById = async () => {
    const article = await Blog.findById("6b1a135d173c518de25905b4")
    console.log(article)
}
const updateOneBlogById = async () => {
    const article = await Blog.findById("6b1a41c763194239ee777775");
    article.title = "The Most Awesomest Post Ever!!"
    article.save()
    console.log(article)
}

updateOneBlogById()

const deleteBlog = async () => {
    const article = await Blog.findByIdAndDelete("6b1a135d173c518de25905b4");
    console.log(article)
}

const deleteManyBlogs = async () => {
    const deleteBlogs = await Blog.deleteMany({ title: "Awesome Post!" });
    console.log(deleteBlogs)
}

const createErrorBlog = async () => {
    const errorBlog = new Blog({
        // title: "ABC123", 
        slug: "This-IsA-New-Post",
        author: "Morgan Freeman"
    })
    await errorBlog.save()
    console.log(errorBlog)
}

// getAllBlogs()

// createErrorBlog()

// saveNewBlog();
