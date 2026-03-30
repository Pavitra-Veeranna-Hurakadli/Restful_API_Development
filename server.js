const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());

let books = [
    { id: 1, title: "C Programming", author: "Dennis Ritchie" },
    { id: 2, title: "JavaScript Basics", author: "Brendan Eich" }
];

let currentId = 3;

app.post("/books", (req, res) => {
    const { title, author } = req.body;
    const newBook = { id: currentId++, title, author };
    books.push(newBook);
    res.status(201).json(newBook);
});


app.get("/books", (req, res) => {
    res.json(books);
});


app.get("/", (req, res) => {
    res.send("Server running on http://localhost:3000");
});


app.get("/books/:id", (req, res) => {
    const book = books.find(b => b.id == req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
});


app.put("/books/:id", (req, res) => {
    const book = books.find(b => b.id == req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    book.title = req.body.title || book.title;
    book.author = req.body.author || book.author;

    res.json(book);
});

app.delete("/books/:id", (req, res) => {
    const index = books.findIndex(b => b.id == req.params.id);
    if (index === -1)
        return res.status(404).json({ message: "Book not found" });

    const deleted = books.splice(index, 1);
    res.json(deleted[0]);
});


app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});