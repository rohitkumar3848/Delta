const express=require("express");
const app=express();
const mongoose=require("mongoose");
const path=require("path");
const Chat=require("./models/chat.js")
const methodOveride=require("method-override");

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOveride("_method")); 

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatshapp');
}
//New Chat
app.get("/chats/new",(req,res)=>{
    res.render("new.ejs");
})
//Post Request for new Chat
app.post("/chats",(req,res)=>{
    let {from ,msg,to}=req.body;
    let newChat=new Chat({
        from:from,
        msg:msg,
        to:to,
        createdAt:new Date()
    })
    newChat.save()
    .then((res)=>{
        console.log("Data Saved");
    })
    .catch((err)=>{
        console.log(err);
    })
    //console.log(newChat);
    res.redirect("chats");
    //res.render("index.ejs",newChat);
})

//Edit Message
app.get("/chats/:id/edit",async (req,res)=>{
    let {id}=req.params;
    let chat=await Chat.findById(id);
    res.render("edit.ejs",{chat});
})

//Delete Route
app.get("/chats/:id/delete",async (req,res)=>{
    let {id}=req.params;
    let chat=await Chat.findByIdAndDelete(id);
    res.redirect("/chats");
})

//Edit/Update message Route
app.put("/chats/:id",async (req,res)=>{
    //console.log("Hello");
    let {id}=req.params;
    //console.log(id);
    let {msg:newMsg}=req.body;
    let updateChat=await Chat.findByIdAndUpdate(id,{msg:newMsg},{runValidators:true ,new:true});
    //console.log(updateChat);
    res.redirect("/chats");
})

//Index.Route
app.get("/chats",async (req,res)=>{
    let chats=await Chat.find();
    //console.log(chats);
    //res.send("Chats Request");
    res.render("index.ejs",{chats});
})


app.get("/",(req,res)=>{
    console.log("Get Request");
    res.send("Get Request");
})


app.listen("8080",(req,res)=>{
    console.log("port 8080 is listening");
})