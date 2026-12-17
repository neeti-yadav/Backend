const { log } = require("console");
const express = require("express");
const app = express();
const ExpressError = require("./ExpressError");


// app.use((req,res) => {
//     console.log("hi i am middleware");
//     res.send("middleware finished")
// })

//middleware -> response send

//creating utility middleware

// app.use((req,res, next) => {
//     console.log(req);
//     next();
// });

//ERROR

app.get("/err", (req,res) =>{
    abcd = abcd;
});
//custom error handling
app.use((err,req,res,next) => {
    let {status , message}= err;
    res.status(status).send(message);
});

//API TOKEN AS QUERY STRING

 const checkToken = (req,res, next ) => {
    let{token} = req.query;
    if(token === "giveaccess") {
        next();
    }
    throw new ExpressError(401, "ACCESS DENIED!");
};

app.get("/api", checkToken, (req,res) => {
    res.send("data");
});


app.get("/" , (req,res) => {
    res.send("hi i am root")
});


app.get("/random", (req,res) => {
    res.send("this is a random page");
});


app.listen(8080, () => {
    console.log("server listening to port 8080");
});