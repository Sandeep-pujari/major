if(process.env.NODE_ENV !== "production"){   // process means environment variables
    require('dotenv').config()
}


// console.log(process.env.SECRET) // remove this after you've confirmed it working

const express = require("express");
const app = express();
const port = 8080;
const mongoose = require("mongoose");
// const Listing = require("./models/listing.js");
const path = require("path");
const method_override = require("method-override")
const ejs_mate = require("ejs-mate");
// const wrapAsync = require("./utils/wrapAsync.js")
const ExpressError = require("./utils/expressError.js");
// const {listingSchema, reviewSchema }  = require("./schema.js");
// const Review = require("./models/review.js");
const session = require("express-session");
const flash = require("connect-flash");
const Localstrategy = require("passport-local");
const User = require("./models/user.js");


const userRouter = require("./routes/user.js");
const listingsRouter = require("./routes/listing.js")
const reviewsRouter= require("./routes/review.js");

const passport = require("passport");


app.set("view engine", "ejs");
app.set("views",path.join(__dirname , "views"));
app.use(express.urlencoded({extended : true}));
app.use(method_override("_method"));
app.engine("ejs" , ejs_mate);
app.use(express.static(path.join(__dirname , "/public")));

const MONO_URL = "mongodb://127.0.0.1:27017/Wanderlust"

main()
    .then(()=>{
        console.log("connected Db");
    }).catch((err)=>{
        console.log(err);
    })



async function main() {
  await mongoose.connect(MONO_URL);

}

const sessionOption = {
    secret: 'MySuperSecret',
    resave: false,
    saveUninitialized: true,
    cookie :{
        expire : Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge : 7 * 24 *  60 * 60 * 1000,
        httpOnly : true,
    }

}

app.get("/",(req,res)=>{
     res.redirect("/listings");
})


app.use(session(sessionOption));
app.use(flash());

app.use(passport.initialize()); // initialize passport
app.use(passport.session());  // use passport to manage session
passport.use(new Localstrategy(User.authenticate()));  // use local strategy for authentication
passport.serializeUser(User.serializeUser()); // use to store user in session
passport.deserializeUser(User.deserializeUser()); // use to get user from session


// app.get("/testListing" , async (req,res)=>{
//     let samplelisting = new Listing({
//         title : "My New Vella",
//         description : "By the beach",
//         price : 1200,
//         location : "Goa",
//         country : "india",
        
//     });

//     await samplelisting.save();
//     console.log("sample was saved")
//     console.log("sucessful")
//     res.send("ok")
               

// })

app.use((req,res,next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;

    // console.log(res.locals.error);
    next();
})



app.use("/listings" , listingsRouter);
app.use("/listings/:id/reviews" , reviewsRouter);
app.use("/users" , userRouter);

// app.get("/demouser" , async (req,res)=>{
//     let fakeuserUser = new User({
//         email : "fakeuser@example.com",
//         username : "fakeuser",
//     });
//     let registeredUser = await User.register(fakeuserUser , "mypassword");
//     res.send(registeredUser);
// })


app.use((req, res, next)=>{
    next(new ExpressError(404 , "Page Not Found!"));

})

app.use((err, req, res, next)=>{
    let{statusCode = 500, message = "Something went wrong"} = err;
    // res.status(statusCode).send(message)
    res.status(statusCode).render("error.ejs" , {message})
})


//review







app.listen(port ,()=>{
    console.log("app is listining port")
})