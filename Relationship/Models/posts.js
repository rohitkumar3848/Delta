const mongoose=require("mongoose");
const {Schema}=mongoose;

const MONGO_URL="mongodb://127.0.0.1:27017/relation-demo";

main()
.then((req,res)=>{
    console.log("Connection Sucessfull");
})
.catch((req,res)=>{
    console.log("Error");
})

async function main(){
    await mongoose.connect(MONGO_URL);
}
// One-To-Many
const userSchema=new Schema({
    username:String,
    email:String,
})

const postSchema=new Schema({
    content:String,
    likes:Number,
    user:[
        {
            type:Schema.Types.ObjectId,
            ReferenceError:"User",
        }
    ]
});

const User=mongoose.model("User",userSchema);
const Post=mongoose.model("Post",postSchema);

const addData=async()=>{
    // let user1=await User({
    //     username:"Rohit Kumar",
    //     email:"rohitkumard2003@gmail.com",
    // });
    // let user=await User.findOne({username:"Rohit Kumar"});
    // let post2=new Post({
    //     content:"Second Post",
    //     likes:12,
    // });
    // post2.user=user;
    // // await user1.save();
    // await post2.save();
    let result=await Post.findOne({}).populate("user","username");
    console.log(result);
}

addData();

// let delData=async()=>{
//     await Post.findByIdAndDelete("659eac7898213384066853d7");
//     await User.findByIdAndDelete("659ea47abf2a837e31cb6301");
// }
// delData();