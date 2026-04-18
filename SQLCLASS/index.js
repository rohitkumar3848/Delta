const {faker}=require("@faker-js/faker");
const mysql=require("mysql2");
const express=require("express");
const app=express();
const path=require("path");
const methodOverride=require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));

app.set("views engine","ejs");
app.set("views",path.join(__dirname,"/views"));


const c=mysql.createConnection({
    host:'localhost',
    user:'root',
    database:'USERLOGIN',
    password:'Rohit@123'
});
let getUser=()=>{
    return [
        
        faker.datatype.uuid(),
        faker.internet.userName(),
        faker.internet.email(),
        faker.internet.password()
    ];
};
//let q="insert into user values ?";
// let users=[
//     ["124","rahul_kumar","rahulkumard2003@gmail.com","Rahul@123"],
//     ["125","rohan_kumar","rohankumard2003@gmail.com","Rohan@123"],
//     ["126","ram_kumar","ramkumard2003@gmail.com","Ram@123"]
// ];
// let data=[];
// for(let i=1;i<=50;i++){
//     data.push(getUser());
//     //console.log(getUser());
// }
// try{
//     c.query(q,[data],(err,result)=>{
//         if(err){
//             throw err;
//         }
//         console.log(result);
//     })
// }
// catch(err){
//     console.log(err);
// }


//home
app.get("/",(req,res)=>{
    let q=`select count(*) from user`;
    try{
    c.query(q,(err,result)=>{
        if(err){
            throw err;
        }
        //console.log(result[0]);
        //res.send(result[0]);
        let count=result[0]["count(*)"];
        res.render("home.ejs",{count});
    });
    }
    catch(err){
        console.log(err);
        res.send("Some eror occur");
    }
    
    //res.send("Welcome to get request");
});

//showuser
app.get("/user",(req,res)=>{
    let q=`select * from user`;
    try{
    c.query(q,(err,users)=>{
        if(err){
            throw err;
        }
        //console.log(users);
        //res.send(users);
        res.render("showUsers.ejs",{users});
    });
    }
    catch(err){
        console.log(err);
        res.send("Some eror occur");
    }
});

//Edit Route
app.get("/user/:id/edit",(req,res)=>{
    let {id}=req.params;
    let q=`select * from user where id='${id}'`;
    try{
        c.query(q,(err,result)=>{
            if(err){
                throw err;
            }
            let user=result[0];
            res.render("edit.ejs",{user});
        });
    }
    catch(err){
            console.log(err);
            res.send("Some eror occur");
    }
})

//Updated(DB) Route
app.patch("/user/:id",(req,res)=>{
    //res.send("Updated");
    let {id}=req.params;
    let {password:formPass ,username:newUsername}=req.body;
    let q= `select * from user where id='${id}'`;
    try{
        c.query(q,(err,result)=>{
            if(err){
                throw err;
            }
            let user=result[0];
            if(formPass!=user.password){
                res.send("Wrong Password");
            }
            else{
                let q2=`update user set username='${newUsername}' where id='${id}'`;
                try{
                    c.query(q2,(err,result)=>{
                        if(err){
                            throw err;
                        }
                        res.redirect("/user");
                    });
                }
                catch(err){
                    console.log(err);
                    res.send("Some eror occur");
                }
            }
            
        });
    }
    catch(err){
            console.log(err);
            res.send("Some eror occur");
    }
})

//Delete USER
//Edit Route
app.get("/user/:id/delete",(req,res)=>{
    let {id}=req.params;
    let q=`delete from user where id='${id}'`;
    try{
        c.query(q,(err,result)=>{
            if(err){
                throw err;
            }
            res.redirect("/user");
        });
    }
    catch(err){
            console.log(err);
            res.send("Some eror occur");
    }
})

// Add a new user route
app.post("/user/add", (req, res) => {
    // Extract user data from the request body
    const { username, email, password } = req.body;

    // Generate a UUID for the new user
    const userId = faker.datatype.uuid();

    // Create a query to insert the new user into the database
    const q = "INSERT INTO user (id, username, email, password) VALUES (?, ?, ?, ?)";
    const values = [userId, username, email, password];

    try {
        c.query(q, values, (err, result) => {
            if (err) {
                throw err;
            }
            console.log("New user added:", result);
            res.redirect("/user"); // Redirect to the user list page after adding the user
        });
    } catch (err) {
        console.log(err);
        res.send("Some error occurred");
    }
});


app.listen("8080",()=>{
    console.log("server is listening to port 8080");
});
//c.end();



// console.log(getUser());