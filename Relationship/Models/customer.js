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
const orderSchema=new Schema({
    item:String,
    price:Number,
})

const customerSchema=new Schema({
    name:String,
    orders:[
        {
            type:Schema.Types.ObjectId,
            ReferenceError:"Order",
        }
    ]
});

// customerSchema.pre("findOneAndDelete",async()=>{
//     console.log("PRE MIDDLEWARE");
// });

customerSchema.post("findOneAndDelete",async(customer)=>{
    if(customer.orders.length){
        let res=await Order.deleteMany({ _id:{$in:customer.orders}});
        console.log(res);
    }
 
    console.log("POST MIDDLEWARE");
});  

const Order=mongoose.model("Order",orderSchema);
const Customer=mongoose.model("Customer",customerSchema);

// const addCustomer=async()=>{
//     // let cust1=new Customer({
//     //     name:"Rohit Kumar"
//     // });
//     // let order1=await Order.findOne({item:"Samosa"});
//     // let order2=await Order.findOne({item:"Bread"});
//     // cust1.orders.push(order1);
//     // cust1.orders.push(order2);
//     // let res=await cust1.save();
//     // console.log(res);
//     let res=await Customer.find({}).populate("orders");
//     console.log(res);
// };

// addCustomer();
// const addOrders=async()=>{
//     let res=await Order.insertMany([
//         {item:"Samosa",price:12},
//         {item:"Cold Drink",price:40},
//         {item:"Bread",price:30},
//     ]);
//     console.log(res);
// }

// addOrders();

const addCust=async()=>{
    let newCust=new Customer({
        name:"Luv Kumar",
    });
    let newOrder=new Order({
        item:"Pizza",
        price:250,
    });
    newCust.orders.push(newOrder);
    await newOrder.save();
    await newCust.save();
    console.log("Added new Customer");
};
//addCust(); 

const delCust=async()=>{
    let data=await Customer.findByIdAndDelete("65a621a3c158975c704a385a");
    console.log(data);
}
delCust(); 
// const delOrder=async()=>{
//     let data=await Order.findByIdAndDelete("65a61c6388a99a0d85b28952");
//     console.log(data);
// }

// delOrder();