const mongoose = require("mongoose");
const Chat = require("./Models/chat.js");

main()
.then(() => {
    console.log("connection successful");
})
.catch((err) => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');

}

let allChats = [
    {
    from: "kriti",
    to:"preetee",
    msg: "Send me your exam sheet",
    created_at: new Date()
    },
     {
    from: "Nakul",
    to:"karan",
    msg: "Send me your result bro",
    created_at: new Date()
    },
     {
    from: "ayush",
    to:"milee",
    msg: "call me",
    created_at: new Date()
    },
    {
    from: "rishi",
    to:"kiran",
    msg: "call you later",
    created_at: new Date()
    },
    {
    from: "Shobhit",
    to:"Saloni",
    msg: "Momos khane chalegi kya????",
    created_at: new Date()
    },
]

Chat.insertMany(allChats);

