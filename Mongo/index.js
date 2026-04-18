const mongoose=require("mongoose");
//Connect Method return Promise
main()
.then((res)=>{
    console.log("Connection Sucessfull :"+res);
})
.catch((err)=>{
    console.log(err);
})


//Create Connection
async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/College");
}

//Create Schema
const userSchema=new mongoose.Schema({
    name:String,
    age:Number,
});

//Models
const User=mongoose.model("User",userSchema);
//Insert One Document in users collection
// const user1=new User({
//     name:"Rohit Kumar",
//     age:20,
// });
// user1.save()
// .then((res)=>{
//     console.log("Saved Sucessfully :"+res);
// })
// .catch((err)=>{
//     console.log(err);
// })


//Insert Many Documents
// User.insertMany([
//     {name:"Shiv",age:22},
//     {name:"Shub",age:22}
// ]).then((data)=>{
//     console.log("data saved sucessfully"+data);
// })

//Find Documents and colections
// User.findById("6597a29f7f0ed5458927c9ad")
// .then((res)=>{
//     console.log("Fetched Sucessfully :"+res.name);
// })
// .catch((err)=>{
//     console.log(err);
// })

//Update
// User.updateMany({age:{$gt:20}},{age:70})
// .then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// })
// User.find().then((res)=>{
//     console.log(res);
// })

//Delete
// User.deleteMany({age:{$eq:75}}).then((res)=>{
//     console.log(res);
// })

