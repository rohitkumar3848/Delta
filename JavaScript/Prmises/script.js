// let url="https://catfact.ninja/fact";
// let url="https://dog.ceo/api/breeds/image/random";
// fetch(url)
// .then((res)=>{
//     return res.json();
// })
// .then((data)=>{
//     console.log("data 1",data.fact);
//     return fetch(url);
// })
// .then((res)=>{
//     return res.json();
// })
// .then((data2)=>{
//     console.log("data 1",data2.fact);
// })
// .catch((err)=>{
//     console.log("Error -",err);
// });
// console.log("I am Happy");

// async function getDetails(){
//     try{
//         let res=await fetch(url);
//         let data=await res.json();
//         console.log(data.fact);
//     }
//     catch(e){
//         console.log(e);
//     }
// }


// let btn=document.querySelector("button");

// btn.addEventListener("click",async ()=>{
//     let fact=await getDetails();
//     console.log(fact);
//     let p1=document.querySelector("#result");
//     p1.innerText=fact;
// })


// let url="https://icanhazdadjoke.com/";

// async function getJokes(){
//     try{
//         const config={headers :{Accept:"application/json"}};
//         let res=await axios.get(url,config);
//         console.log(res.data);
//     }
//     catch(e){
//         console.log(e);
//     }
// }


// async function getDetails(){
//     try{
//         let res=await axios.get(url);
//         return res.data.fact;
//     }
//     catch(e){
//         console.log(e);
//         return "No data found";
//     }
// }


// let btn=document.querySelector("button");

// btn.addEventListener("click",async ()=>{
//     let link=await getDetails();
//     console.log(link);
//     let img=document.querySelector("#result");
//     img.setAttribute("src",link);
// })

// async function getDetails(){
//     try{
//         let res=await axios.get(url);
//         return res.data.message;
//     }
//     catch(e){
//         console.log(e);
//         return "No Image found";
//     }
// }

let url="http://universities/hipolabs.com/search?name=";

let btn=document.querySelector("button");
let input=document.querySelector("input");

btn.addEventListener("click",async ()=>{
    let country=input.value;
    console.log(country);

    let colleges=await getData(country);
    console.log(colleges);
    show(colleges);
});

function show(){
    let ul=document.querySelector("#list");
    ul.innerText="";
    for(cl of colleges){
        let li=document.createElement("li");
        li.innerText=cl.name;
        ul.appendChild(li);
    }
}

async function getData(country){
    try{
        let res=await axios.get(url+country);
        return res.data; 
    }
    catch(e){
        console.log(e);
        return [];
    }
}