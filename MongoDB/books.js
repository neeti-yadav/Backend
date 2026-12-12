const mongoose = require('mongoose');


main()
    .then((res) => {
    console.log("connection success");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/amazon');
}

const bookSchema = new mongoose.Schema({
    title: {
        type:String,
        required: true,
        maxLength: 20,
    },
    author: {
        type:String,
        min:1
    },
    price: {
        type:Number,
    },
    discount:{
        type:Number,
        default:0,
    },
    category:{
        type:String,
        enum:["fiction", "non-fiction"],
    },
    genre: [String]
});

const Book = mongoose.model("Book", bookSchema);
Book.findByIdAndUpdate("6b1acb0526703a0b469fc6e1", {price: -100}, {runValidators: true})
.then(res => {
    console.log(res);
})
.catch((err) => {
    console.log(err);
});

let book1 = new Book({
    title: "Three States",
    author: "Krish Malhotra",
    price: 600,
    category:"fiction",
    genre:["comics", "superheroes", "fiction"]
});

book1
   .save()
   .then((res) => {
    console.log(res);
   })
   .catch((err) => {
    console.log(err);
   })