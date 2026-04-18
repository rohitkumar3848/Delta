const mongoose=require("mongoose");
const Chat=require("./models/chat.js");

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatshapp');
}


let allChats=[
    {
        from:"Rohit",
        to:"Shub",
        msg:"Hello shub",
        createdAt:new Date(),
    },
    {
        from:"Ram",
        to:"Shyam",
        msg:"sjdbx jnecjq",
        createdAt:new Date(),
    },
    {
        from:"Mohit",
        to:"Shona",
        msg:"Hellwno shub",
        createdAt:new Date(),
    },
    {
        from:"Love",
        to:"Polo",
        msg:"wejc dwcj",
        createdAt:new Date(),
    },
    {
        from:"Shub",
        to:"Shiv",
        msg:"Hewcjllo xjbdw",
        createdAt:new Date(),
    },
]


Chat.insertMany(allChats);