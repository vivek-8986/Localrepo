const mongoose = require("mongoose");
main ()
.then(() => {
    console.log("connection successful");
})
.catch((err) => console.log(err));

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/test");
}
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
}); 

const User  = mongoose.model("User", userSchema);

User.findByIdAndDelete("6b222ef4e788bad40da7f342")
.then((res) => {
    console.log(res);
})
.catch((err) => {
    console.log(err);
});


// User.findOneAndUpdate({name:"Mira"},{ age: 45},{new:true})
// .then((res) => {
//     console.log(res);

// })
// .catch((err) => {
//     console.log(err);
// });

// User.findOne({age: {$gt:40}})
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log(err);
//     });


// User.insertMany([
//     { name:"Ramu",email:"Ramu@gmail.com",age: 34},
//     { name:"Mira",email:"Mira@gmail.com",age: 50},
//     { name:"kunal",email:"Kunal@gmail.com",age: 23},
// ]).then((res) => {
//     console.log(res);
// });

// const user2 = new User({
//     name: "Rahul",
//     email:"rahul@singh.in",
//     age: 14,
// });
// user2.save()
// .then((res) => {
//     console.log(res);
// })
// .catch((err) =>{
//     console.log(err);
// });
