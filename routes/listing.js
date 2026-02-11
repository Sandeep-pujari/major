const express =  require("express");
// const Listing = require("../models/listing.js");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
// const ExpressError = require("../utils/expressError.js");
// const {listingSchema, reviewSchema }  = require("../schema.js");
const {isLoggedIn, isOwner, validatedlisting} = require("../middleware.js")
const {Index, renderNewForm, ShowListing, createNewListing, editListing, updateListing, deleteListing} = require("../controllers/listings.js");
const multer  = require('multer')
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});  // to save a file in local folder 'uploads'


 // index route
router.route("/")
    .get(wrapAsync(Index)) 
    .post(isLoggedIn, 
        validatedlisting, 
        upload.single('listing[image][url]'), // multer middleware to handle multipart/form-data
        wrapAsync(createNewListing)
    );    
     

// new route
router.get("/new" ,isLoggedIn, renderNewForm);


router.route("/:id")
      .get(wrapAsync(ShowListing)) // show route
      .put(isLoggedIn, isOwner,upload.single('listing[image][url]'),validatedlisting, wrapAsync(updateListing)) // update route
      .delete(isLoggedIn, isOwner, wrapAsync(deleteListing)); // delete route 


//edit route
router.get("/:id/edit",
    isLoggedIn,
    isOwner, 
    wrapAsync(editListing));

module.exports = router;