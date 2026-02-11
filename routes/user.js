const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
// const { saveRedirectUrl } = require("../middleware.js");
const {signup, signForm, loginForm, login, logout} = require("../controllers/user.js");


router.route("/signup")
      .get(signForm)
      .post(wrapAsync(signup));


router.route("/login")
      .get(loginForm)
      .post(
        passport.authenticate('local',{
        failureRedirect: '/users/login',  failureFlash : true })
        ,login);




router.get("/logout", logout)


// app.get("/demouser" , async (req,res)=>{
//     let fakeuserUser = new User({
//         email : "fakeuser@example.com",
//         username : "fakeuser",
//     });
//     let registeredUser = await User.register(fakeuserUser , "mypassword");
//     res.send(registeredUser);
// })


module.exports = router;