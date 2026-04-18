const express=require("express")
const app=express();
const path=require("path");

const port=8000;
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

// app.use((req,res)=>{
//     console.log("request recieved");
//     res.send('response is sending');
// })

app.get("/",(req,res)=>{
    res.render("home");
})

app.get("/ig/:username",(req,res)=>{
    const followers=["Rohit","Rahul","Shiv"];
    let {username}=req.params;
    res.render("instagram.ejs",{username,followers});
})
// app.get("/orange",(req,res)=>{
//     res.send("This is orange path");
// })
// app.get("/banana",(req,res)=>{
//     res.send("This is banana path");
// })
// app.get("*",(req,res)=>{
//     res.send("This path doesn' exist");
// })
// app.get("/",(req,res)=>{
//     res.send("This post root path request");
// })
app.listen(port,()=>{
    console.log(`app is listening on port ${port}`);
})