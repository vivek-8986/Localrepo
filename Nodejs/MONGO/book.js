const mongoose = require("mongoose");
main ()
.then(() => {
    console.log("connection successful");
})
.catch((err) => console.log(err));

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/amazon");
}



const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required:true,
        maxLength:50,
    },
    author: {
        type: String,
    },
    price: {
        type: Number,
        min:0,
    },
    discount:{
        type:Number,
        default:0
    },
    category:{
        type:String,
        enum:["fiction", "non-fiction"],
    },
    genre:[String],
});

const Book = mongoose.model("Book",bookSchema);

Book.findByIdAndUpdate("6b22ade825471b1e14909449",{price:-100},{runValidators:true})
.then((res) => {
    console.log(res);
})
.catch((err) => {
    console.log(err);
});


// let book1 = new Book({
//     title:"Gone Girld",
    
//     price:"43",
//     genre: ["comics","superheroes","fiction"],
// })
// book1.save()
// .then((res) => {
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// });