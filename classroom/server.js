const express = require("express");
const app = express();
const users = require("./router/users.js")
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");
// const cookieParser = require("cookie-parser");

// app.use(cookieParser("secretcode"));
// app.get("/getcookie" , (req , res)=>{
//     res.cookie("made-in" , "india", {signed : true});
 

//     res.send("cookie")
// })
// app.get("/" , (req,res)=>{
//     console.log(req.cookies);
//     console.log(req.signedCookies)
//     res.send("ok")
// })

// app.use("/user" , users);
app.set("view engine", "ejs");
app.set("views",path.join(__dirname , "views"));

const sessionPotion = {
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized: true,

}

app.use(session(sessionPotion));

app.use(flash());

app.get("/test", (req,res)=>{
    console.log(req.session)
    res.send("nice");
})

app.get("/requestcount", (req,res)=>{
    if(req.session.count){
        req.session.count++;
    }else{
        req.session.count = 1;
    }
    res.send(`Your visited count is ${req.session.count} `);
})

app.get("/request",(req,res)=>{
    let {name} =  req.query;
    req.session.name = name;
    req.flash("sucess", "Thank you")
    res.redirect("/hello")

})

app.get("/hello" ,(req,res)=>{
    res.locals.msg = req.flash("sucess" )
   
    res.render("page.ejs" , {name : req.session.name });
    
})


app.listen(3000 , ()=>{
    console.log("server is listning")
})