const express=require("express");
const app=express();
const path=require("path");
port=8080;
const { v4 : uuidv4}=require('uuid');


app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));

let posts=[
    {
        id: uuidv4(),
        username:"rohitkumar",
        content:"Hello, everyone my name is Rohit kumar",
    },
    {
        id: uuidv4(),
        username:"rahulkumar",
        content:"Hello, everyone my name is Rahul kumar",
    },
    {
        id: uuidv4(),
        username:"shivkumar",
        content:"Hello, everyone my name is Shiv kumar",
    },
    {
        id: uuidv4(), 
        username:"lokeshkumar",
        content:"Hello, everyone my name is Lokesh kumar",
    },
];


app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
    //res.send("Server working well");
})

app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=> id === p.id);
    //console.log(post);
    res.render("show.ejs",{post}) ;
})

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
    //res.send("Server working well");
})

app.post("/posts",(req,res)=>{
    //res.render("new.ejs");
    let {username,content}=req.body;
    let id=uuidv4();
    posts.push({id,username,content});
    //console.log(req.body);
    //res.send("Post Request is Working");
    res.redirect("/posts");
    //res.send("Server working well");
})

// app.patch("/posts/:id",(req,res)=>{
//     let {id}=req.params;
//     let newContent=req.body.content;
//     let post=posts.find((p) => id === p.id);
//     post.content=newContent;
//     console.log(post);  
//     res.send("patch request is working");
// })

app.listen(port,()=>{
    console.log(`Listening port ${port}`);
})