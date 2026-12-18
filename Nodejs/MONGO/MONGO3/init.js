const mongoose = require('mongoose');
const Chat = require("./models/chat.js");

main().then( () => {
    console.log("connection sucessfull");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}



let allChats = [
    {
        from: "neha",
        to: "puja",
        msg: "send me your photoes",
        created_at: new Date(),
    },
    {
        from: "rahul",
        to: "amit",
        msg: "Hey bro, how are you?",
        created_at: new Date(),
    },
    {
        from: "priya",
        to: "neha",
        msg: "Are you coming to college today?",
        created_at: new Date(),
    },
    {
        from: "amit",
        to: "rahul",
        msg: "Yes, I will reach in 10 minutes.",
        created_at: new Date(),
    },
    {
        from: "puja",
        to: "neha",
        msg: "Please send me the notes.",
        created_at: new Date(),
    },
    {
        from: "rohit",
        to: "aman",
        msg: "Let's play cricket today.",
        created_at: new Date(),
    },
    {
        from: "neha",
        to: "priya",
        msg: "Thank you so much!",
        created_at: new Date(),
    },
    {
        from: "aman",
        to: "rohit",
        msg: "Sure bro, see you soon.",
        created_at: new Date(),
    }
];

Chat.insertMany(allChats);