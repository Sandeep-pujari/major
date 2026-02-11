const Review = require("../models/review.js");
const Listing = require("../models/listing.js");

module.exports.allReviews = async(req,res)=>{  // nothing but /listings/:id/reviews
    // console.log(req.params.id);
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    // res.redirect("/listings");
    // res.redirect("/listings");
    req.flash("success", "New Review is created");
    res.redirect(`/listings/${listing._id}`);

}

module.exports.deleteReview = async (req,res) =>{     // nothing but /listings/:id/reviews/:reviews_id
    let {id, review_id} = req.params;
    // console.log(review_id);
    await Listing.findByIdAndUpdate(id ,{$pull:{reviews : review_id}});
    await Review.findByIdAndDelete(review_id);
    req.flash("success", "Review is Deleted");
    res.redirect(`/listings/${id}`);

}