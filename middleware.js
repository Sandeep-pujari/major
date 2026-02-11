const Listing = require("./models/listing");
const Review= require("./models/review.js");
const {listingSchema, reviewSchema }  = require("./schema.js");
const ExpressError = require("./utils/expressError.js");


module.exports.isLoggedIn = (req, res, next)=>{  // middleware to check if user is logged in
    // console.log(req.path , "", req.originalUrl);
    // console.log(req.session);
    if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;         // save the url user requested
        req.flash("error" , "You must be logged in to create a listing!");
        return res.redirect("/users/login");
    }
    next();
}

// module.exports.saveRedirectUrl = (req,res,next)=>{  // middleware to save redirect url in locals
//     if(req.session.redirectUrl){                        // if there is a redirect url saved in session
//         // sanitize stored redirect URL: remove query string and avoid HTTP-verb override paths
//         let stored = req.session.redirectUrl;
//         let pathOnly = stored.split('?')[0]; // drop query params like _method=DELETE
//         // if redirect points to a reviews delete/update path, send user to the listing show page instead
//         // e.g. /listings/:id/reviews or /listings/:id/reviews/:review_id -> /listings/:id
//         let sanitized = pathOnly.replace(/\/reviews(?:\/[0-9a-fA-F]{1,})?$/,'');
//         // fallback to pathOnly if replace didn't change it
//         res.locals.redirectUrl = sanitized || pathOnly;
//         // clear session value so it isn't reused accidentally
//         delete req.session.redirectUrl;
//     }
//     next();
// }

module.exports.isOwner = async (req,res,next)=>{
    let {id} = req.params;
    let list = await Listing.findById(id);
    if(!list.owner.equals(res.locals.currUser._id )){
        req.flash("error" , "You do not Owner of this listing!");
        return res.redirect(`/listings/${id}`);
    }
    next();
}


//method to validate listing using joi schema
module.exports.validatedlisting = (req,res,next)=>{
    let result = listingSchema.validate(req.body);
    if(result.error){
        throw new ExpressError(400 , result.error);
    }else{
        next();
    }
}

//method to validate Review using joi schema
module.exports.validatedReview = (req,res,next)=>{
    let result = reviewSchema.validate(req.body);
    if(result.error){
        throw new ExpressError(400 , result.error);
    }else{
        next();
    }
}


module.exports.isReviewAuthor = async (req,res,next)=>{
    let {id, review_id} = req.params;
    let review = await Review.findById(review_id);
    if(!review.author.equals(res.locals.currUser._id )){
        req.flash("error" , "You are not a Owner of this Review !");
        return res.redirect(`/listings/${id}`);
    }
    next();
}