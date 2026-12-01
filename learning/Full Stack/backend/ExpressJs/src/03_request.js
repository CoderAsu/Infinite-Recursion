import express from 'express';

const app = express();

app.listen(4560, () => {
    console.log("Sucessfully connected on port 4560");
})

// middleware
app.use(express.json()); 
app.use(express.urlencoded({extended: false}))







app.post('/about', (req, res) => {
    res.send(req.body);
})

app.post('/data', (req, res) => {
    res.send(req.body);
})

app.get('/hostname', (req, res) => {
    res.send(req.hostname);
})

app.get('/ip', (req, res) => {
    res.send(req.ip);
})

app.get('/ips', (req, res) => {
    res.send(req.ips);
})

app.get('/method', (req, res) => {
    res.send(req.method);
})

app.get('/originalUrl', (req, res) => {
    res.send(req.originalUrl);
})

app.get('/path', (req, res) => {
    res.send(req.path);
})

app.get('/prot', (req, res) => {
    res.send(req.protocol);
})

app.get('/isSecure', (req, res) => {
    res.send(req.secure);
})

app.get('/route', (req, res) => {
    res.send(req.route);
})

app.get('/accept', (req, res) => {
    if(req.accepts('html')){
        res.send("<h1> Hello, User </h1>");
    } else if(req.accepts('json')){
        res.send({message: "Hi, Jinwoo"});
    } else {
        res.send("Content type not supported!")
    }
})



app.get('/req', (req, res) => {
    res.send(req.headers);
})

app.get('/req2', (req, res) => {
    res.send(req.get("Connection"));
})


app.post('/getData', (req, res) => {
    if(req.is('application/json')){
        res.send("Valid JSON Data");
    } else if(req.is("text/html")){
        res.send("HTML Data");
    } else {
        res.status(400).send("Unsupported Content Type");
    }
})