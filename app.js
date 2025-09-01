const express = require("express");
const ExpressError = require("./ExpressError");
const app = express();

// middleware -> respose send
// app.use( (req, res) => {
//     console.log("Hi, I am middleware");
//     res.send("middleware finished");
// });

// next middleware:-
// app.use( ( req, res, next) => {
//     console.log("Hi, I am 1st middleware");
//     next();
// });

// app.use( ( req, res, next) => {
//     console.log("Hi, I am 2nd middleware");
//     next();
// });

// Creating Utility middleware:-
// app.use( (req, res, next) => {
//     console.log(req.method, req.hostname, req.path, req.url);
//     next();
// });

// // 404 error middleware:-
// app.use( (req, res) => {
//     res.send("Page not found");
// });

// API Token as Query String:-
app.use("/api", (req, res, next) => {
    let {token} = req.query;
    if(token === "giveaccessniki") {
        next();
    }
    throw new Erpress(401, "Access Denied");
})

app.get("/api", (req, res) => {
    res.send("data");
})

// Error Handling:-
app.get("/wrong", (req, res) => {
    abcd = abcd;
});

// Activity:- Create an admin route & send an eror with a 403nstatus code
app.get("/admin", (req, res) => {
    throw new ExpressError(403, "Access is forbidden");
});  

// Error Handler Middleware:-
app.use( (err, req, res, next) => {
    console.log("---- Error ----");
    next(err);
});

app.get("/", (req, res) => {
    res.send("Hi, I am root");
});

app.get("/random", (req, res) => {
    res.send("this is arandom page");
});

app.listen(8080, () => {
    console.log("Server Lesting to port 8080");
});