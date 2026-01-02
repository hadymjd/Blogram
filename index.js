import express from "express";
import bodyParser from "body-parser";

var app = new express();
var port = 3000;

let userName = "";
let posts = [];

app.use(express.static("public"));
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.render("index.ejs");
});

app.get("/home", (req, res) => {
    res.render("home.ejs", {name: userName, posts: posts});
});

app.get("/about", (req, res) => {
    res.render("about.ejs");
})

app.get("/contact", (req, res) => {
    res.render("contact.ejs");
});

app.get("/create", (req, res) => {
    res.render("create.ejs");
});

app.post("/home", (req, res) => {
    userName = req.body.myName;
    res.render("home.ejs", {name: userName, posts: posts});
});

app.post("/submit-post", (req, res) => {
    const newPost = {
        id: Date.now(), // Creates a unique ID based on the timestamp
        title: req.body.title,
        content: req.body.content,
        author: userName,
        date: new Date().toLocaleDateString()
    };
    
    posts.push(newPost);
    res.redirect("/home");
});

app.get("/edit/:id", (req, res) => {
    const idToEdit = parseInt(req.params.id);
    const foundPost = posts.find(post => post.id === idToEdit);
    
    res.render("edit.ejs", { 
        name: userName, 
        post: foundPost 
    });
});

app.post("/update-post/:id", (req, res) => {
    const idToUpdate = parseInt(req.params.id);
    const postIndex = posts.findIndex(post => post.id === idToUpdate);

    posts[postIndex].title = req.body.title;
    posts[postIndex].content = req.body.content;

    res.redirect("/home");
});

app.post("/delete-post", (req, res) => {
    const idToDelete = parseInt(req.body.postId);
    posts = posts.filter(post => post.id !== idToDelete);
    res.redirect("/home");
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});