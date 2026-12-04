import express from 'express';


const app = express();

app.listen(4000, () => {
    console.log("Sucessfully connected on port 4000");
})

app.get("/youtube", (req, res) => {
    res.redirect("https://www.youtube.com/");
})

app.get('/obj', (req, res) => {
    res.send({
        name: "Jinwoo Sung",
        work: "Hunter"
    })
})

app.get('/heroes', (req, res) => {
    res.send(
        ["Ironman", "Hulk", "Captian America", "Thor"]
    )
})

app.get('/obj2', (req, res) => {
    res.json(
        {
            name: "Jinwoo Sung",
            age: 24,
            work: "Hunter"
        }
    )
})


app.get('/obj3', (req, res) => {
    const userData = [
        {id: 1, name: 'Rohan'},
        {id: 2, name: 'Samrat'}
    ]
    res.jsonp(userData);
})

app.get('/home', (req, res) => {
    res.redirect(301,"/obj3");
})



/*
    Redirect Code
    -> 301 = A permanent redirect use when a resource has been moved to a new URL.

    -> 302 = A temporary redirect use when a resource has been moved to a new URL.

    -> 303 = A temporary redirect used after a POST or PUT operation.

    -> 307 = A temporary redirect similar to 302, but better for sites with non-GET operations.

    -> 308 = The permanent counterpart to the 307 redirect.

*/




app.set('view engine', 'ejs');

app.get('/important', (req, res) => {
    res.render("user")
})


app.get('/payment', (req, res) => {
    res.download("./files/paymentGate.pdf", 'payment.pdf');
})



app.get('/getinfo', (req, res) => {
    res.write("Hello user! how are you?");
    res.end();
})




app.get('/error', (req, res) => {
    res.sendStatus(404);
})


/* 
    Server Status Code

    -> 200 = OK
    -> 201 = Created
    -> 403 = Forbidden
    -> 404 = Not Found
    -> 500 = Internal Server Error
    -> 503 = Service Unavailable
    -> 504 = Gateway Timeout
*/



app.get('/check', (req, res) => {
    console.log(res.headersSent);
    res.send("Hello");
    console.log(res.headersSent);
})


app.get('/datafetch', (req, res) => {
    res.set('custom-header', 'I am using ExpressJs');
    res.send(res.get('custom-header'));
})