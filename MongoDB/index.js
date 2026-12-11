const mongoose = require('mongoose');


main()
    .then((res) => {
    console.log("connection success");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
});

const User = mongoose.model("User", userSchema);


User.findByIdAndDelete("6b1a5ddd79c9ca94bab2eb88").then(res=>{
    console.log(res);
})

// User.deleteMany({age: 60}).then(res=>{
//     console.log(res);
// })

// User.deleteOne({name: "Tony"}).then(res=>{
//     console.log(res);
// })

// User.findByIdAndUpdate({"6b1a5ddd79c9ca94bab2eb86"}, {age:88}, {new :true})
// .then(res =>{
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// });

// User.findById("6b1a5ddd79c9ca94bab2eb86")
//     .then(res => {
//     console.log(res)
//     })
//     .catch((err) =>{
//         console.log(err);
//     });


// User.insertMany([
//     {name: "Tony", email: "tony@gmail.com", age:50},
//     {name: "sony", email: "sony@gmail.com", age:40},
//     {name: "pony", email: "pony@gmail.com", age:30},
// ]).then((res) => {
//     console.log(res);
// });


// const Employee = mongoose.model("Employee", userSchema);

// const user1 = new User({
//     name : "Adam",
//     email : "adam@yahoo.in",
//     age: 48,
// });

// user1.save();


// const user2 = new User({
//     name : "eve",
//     email : "eve@yahoo.in",
//     age: 49,
// });

// user2
//     .save()
//     .then((res) => {
//     console.log(res);
// })
// .catch((err) => {
//     console.log(err);
// });