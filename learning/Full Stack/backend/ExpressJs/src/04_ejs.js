import express from 'express';
const app = express();

app.set('view engine', 'ejs');
app.set('views', './my_templates');
app.use(express.urlencoded({extended: false}));


app.listen(3000, () => {
    console.log("connected Sucessfully on port 3000");
})


app.get('/about', (req, res) => {
    res.render('data', {
        title: "About Page", 
        message: "Welcome to EJS!"
    });
})

app.get('/fruits', (req, res) => {
    const items=["Apple", 'Banana', "Cherry"];
    res.render('fruits', {
        title: "Fruits", 
        message: "Welcome to EJS!",
        items
    });
})

app.get('/userdata', (req, res) => {
    const data = [
        {id: 1, name: "Jinwoo Sung", work: "Hunter"},
        {id: 2, name: "Tanjiro Kamado", work: "Demon Slayer"},
        {id: 3, name: "Light Yagami", work: "Death Note"},
        {id: 4, name: "L", work: "Detective"}
    ];

    res.render('userdata', {
        title: "Anime Heroes",
        message: "Welcome to Anime World",
        players: data
    })
})


app.get('/form', (req, res) => {
    res.render('form', {message: null});
})

app.post('/form', (req, res) => {
    const name = req.body.username;

    const message = `Hello, ${name} you submitted the form.`
    res.render('form', {message});
})