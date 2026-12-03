const { faker } = require("@faker-js/faker");
const mysql = require("mysql2");
const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({extended: true}));
app.set("view engine","ejs");
app.set("views",path.join(__dirname, "/views"));



const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Patna@123', 
    database: 'college'
});

function getRandomUser() {
    return [
        faker.string.uuid(),
        faker.internet.username(),
        faker.internet.email(),
        faker.internet.password(),
    ];
}





app.get("/", (req,res) => {
    let q = `SELECT count(*) FROM user`;
    try {
    connection.query(q, (err, result) => {
        if (err) throw err;
        let count = result[0]["count(*)"];
        res.render("home.ejs",{count});
        });
} catch (err) {
    console.log(err);
    res.render("some error in DB");
}

});


// show Route
app.get("/user",(req, res) => {
    let q = `SELECT *  FROM user`;
    try {
    connection.query(q, (err, users) => {
        if (err) throw err;
        res.render("showusers.ejs", {users});
        });
} catch (err) {
    console.log(err);
    res.send("some error in DB");
}
});

app.get("/user/:id/edit", (req,res) =>{
    let {id} = req.params;
    let q = `SELECT * FROM user WHERE id='${ id }'`;
    try {
    connection.query(q, (err, result) => {
        if (err) throw err;
        let user = result[0];
        res.render("edit.ejs",{user}); 
        });
} catch (err) {
    console.log(err);
    res.send("some error in DB");
}
})

// update (DB) Route
app.patch("/user/:id",(req,res) => {
    res.send("updated");
})

app.listen("8080", () => {
    console.log("server is listening to port 8080");
});



// connection.end();