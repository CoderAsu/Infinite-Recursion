import express from 'express';
const app = express();

app.listen(3000, () => {
    console.log("Sucessfully connected on port 3000");
})


app.get("/", (req, res) => {
    res.send("<h1> Home Page</h1>");
})

app.get("/about", (req, res) => {
    res.send("<h1> About Page </h1>");
})

app.get("/gallery", (req, res) => {
    res.send("<h1> Gallery Page </h1>");
})

app.get("/random.txt", (req, res) => {
    res.send("<h1> This is some random text </h1>");
})


app.get("/user/:userid/book/:bookid", (req, res) => {
    res.send(`UserId: ${req.params.userid}<br>BookId: ${req.params.bookid}`);
})


app.get("/search", (req, res) => {
    const name = req.query.name;
    const age = req.query.age;
    res.send(`<h1>I am ${name}, ${age} years old</h1>`);
})

app.use((req, res) => {
    res.status(404).send("Page not found");
});

