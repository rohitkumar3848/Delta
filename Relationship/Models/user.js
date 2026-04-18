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
    adsress:[
        {
            _id:false,
            location:String,
            city:String,
        }
    ],
})

const User=mongoose.model("User",userSchema);

const addUser=async ()=>{
    let user1=new User({
        username:"Rohit Kumar",
        adsress:[
            {
                location:"India",
                city:"Babrala",
            },
        ]
    });
    user1.adsress.push({
        location:"India",
        city:"Delhi"
    });
    let res=await user1.save();
    console.log(res);
};

addUser();