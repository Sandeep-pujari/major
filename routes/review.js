const express = require("express");
const Review = require("../models/review.js");

const wrapAsync = require("../utils/wrapAsync.js");
const {validatedReview, isLoggedIn, isReviewAuthor} = require("../middleware.js")
const router = express.Router({mergeParams : true}); // to access :id from listings.js
const {allReviews, deleteReview} = require("../controllers/reviews.js");

// create review route
router.post("/",isLoggedIn, validatedReview, wrapAsync(allReviews))

// optional: redirect GET / to the listing show (avoid 404 when visiting the reviews path)
router.get("/", wrapAsync(async (req, res) => {
	return res.redirect(`/listings/${req.params.id}`);
}));

// delete review route
router.delete("/:review_id",isLoggedIn,isReviewAuthor, wrapAsync(deleteReview))




module.exports = router;


