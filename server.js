const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(express.static("public"));
app.get("/", (req,res)=>{
    res.sendFile(__dirname + "/public/index.html");
});

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));


const User = mongoose.model("users",
    new mongoose.Schema({
        username:String,
        password:String,
        email:String
    })
);

const Course = mongoose.model("courses",
    new mongoose.Schema({
        courseName:String,
        courseCode:String
    })
);

const Registration = mongoose.model("registrations",
    new mongoose.Schema({
        username:String,
        courseCode:String
    })
);


async function seedData(){

    const u = await User.countDocuments();
    const c = await Course.countDocuments();

    if(u === 0){

        await User.insertMany([
            {username:"shreya",password:"123",email:"shreya@gmail.com"},
            {username:"student",password:"111",email:"student@gmail.com"},
            {username:"vaibhavi",password:"789",email:"vaibhavi@gmail.com"},
            {username:"sanika",password:"456",email:"sanika@gmail.com"}
        ]);

        console.log("Users added");
    }

    if(c === 0){

        await Course.insertMany([
            {courseName:"Cloud Computing",courseCode:"CC101"},
            {courseName:"Machine Learning",courseCode:"ML102"},
            {courseName:"Computer Networks",courseCode:"CN103"}
        ]);

        console.log("Courses added");
    }

}

seedData();

/* LOGIN */

app.post("/login", async(req,res)=>{

    const username = req.body.username;
    const password = req.body.password;

    const user = await User.findOne({
        username: username,
        password: password
    });

    if(user){
        res.json({ok:true});
    }
    else{
        res.json({ok:false});
    }

});


/* COURSES */

app.get("/courses", async(req,res)=>{

    const data = await Course.find();
    res.json(data);

});


/* REGISTER */

app.post("/register", async(req,res)=>{

    const username = req.body.username;
    const courseCode = req.body.courseCode;

    await Registration.create({
        username:username,
        courseCode:courseCode
    });

    res.json({msg:"Registered"});
});

/* USERS */

app.get("/users", async(req,res)=>{

    const data = await User.find({}, {username:1, email:1});
    res.json(data);

});


/* AUTO REGISTER - create/login new user (no email req) */

app.post("/login", async(req,res)=>{

    const {username, password} = req.body;

    let user = await User.findOne({username});

    if(!user){

        // Create new with dummy email

        user = await User.create({username, password, email: username + "@example.com"});

        console.log("New user auto-created:", username);

    } else if(user.password !== password) {

        return res.json({ok: false});

    }

    res.json({ok: true});

});


app.listen(3000,()=>console.log("Server running"));

