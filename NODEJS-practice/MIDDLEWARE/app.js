const express = require("express");
const app = express();
// app.use((req,res,next) => {
//     console.log("Hi, I am 1st middleware");
//     next();
// });

// app.use((req,res,next) => {
//     console.log("Hi, I am 2nd middleware");
//     next();
// });



// app.use((req,res,next) => {
//     req.time = Date.now();
//     console.log(req.method,req.hostname,req.path,req.time);
//     next();
// });

// app.use((req,res,next) => {
//     console.log(req.method);
//     next();
// });


accesstoken = (req,res,next)=> {
    let {token} = req.query;
    if(token === "giveaccess"){
        next();
    }
    res.send("ACCESS DENIED");
};

app.get("/api",accesstoken,(req,res) => {
    throw new Error("ACCESS DENIED");
});

app.get("/wrong",(req,res) => {
    abcd = abcd;
})


app.get("/",(req,res) => {
    res.send("hi i am root");
});

app.get("/random",(req,res) => {
    res.send("this is a random page");

});
app.use((err,req,res,next) => {
    console.log("-------EROOR--------");
    next(err);
});

app.use((err,req,res,next) => {
    console.log("-------EROOR2--------");
    next(err);
});
// 404
app.use((req,res) => {
    res.send("page not found!");
})

app.listen(8080, () => {
    console.log("server is listening at port 8080");
});