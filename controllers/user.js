const User = require("../models/user.js");

module.exports.signForm = (req,res)=>{
    res.render("users/signup.ejs");
}; 

module.exports.signup = async (req,res)=>{
    try{
        let {username , email , password} = req.body;
        let newuser = new User({username, email});
        let registeredUser = await User.register(newuser, password);
        console.log(registeredUser);
        req.login(registeredUser , (err)=>{

            if(err){
                return next(err);
            }
        req.flash("success" , "welcome to wonderlust");
        res.redirect("/listings");
        });     
    }
    catch(e){
        req.flash("error" , e.message);
        res.redirect("/users/signup");
    }
}

module.exports.loginForm = (req,res)=>{
    res.render("users/login.ejs");
};


module.exports.login = async(req,res)=>{
    req.flash("success", "welcome to wonder lust");
    let redirectUrl = res.locals.redirectUrl || "/listings";    // if there is no redirect url saved, redirect to listings
    res.redirect(redirectUrl);
    
};


module.exports.logout = (req,res)=>{
    req.logout((err)=>{
        if(err){
            next(err);
        }
        req.flash("success", "you logouted successfully!")
        res.redirect("/listings")
    })
};
