const Listing = require("../models/listing.js");

module.exports.Index = async(req,res)=>{  // this coud be /listings
    const allListing = await Listing.find({});
    res.render("listings/index.ejs" , {allListing});
}

module.exports.renderNewForm = (req,res)=>{    // this coud be /listings/new
    res.render("listings/new.ejs");

}

module.exports.ShowListing = async (req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id)    
    .populate({path : "reviews",
        populate :{
            path : "author",
        },
    })
    .populate("owner"); // populate meaning fetch the reviews details
    if(!listing){
        req.flash("error", "Listining you requested does not exist!");
        res.redirect("/listings");
    }else{
        res.render("listings/show.ejs" , {listing});

    }

}

module.exports.createNewListing = async (req,res)=>{
    let url = req.file.path;
    let filename = req.file.filename;
    // req.body.listing.image = {url , filename};
    let listing = req.body.listing;
    if(!listing){
        throw new ExpressError(400 , "send a valid data")
    }
    const newListing = new Listing(listing);
    newListing.owner = req.user._id;
    newListing.image = {url , filename};
    await newListing.save(); 
    req.flash("success", "New Listining is created");
    res.redirect("/listings")
};

module.exports.editListing = async (req,res)=>{
    let {id} = req.params;
    const list = await  Listing.findById(id)
    if(!list){
        req.flash("error", "Listining you requested does not exist!");
        res.redirect("/listings");
    }else{
        res.render("listings/edit.ejs" , {list})

    }
};

module.exports.updateListing = async(req,res)=>{
    let {id} = req.params;
    let listing = req.body.listing;
    if(!listing){
        throw new ExpressError(400 , "send a valid data")
    }
    let updatedListing = await Listing.findByIdAndUpdate(id ,{...listing});  // if user uploads a new image then only update the image
    if(typeof req.file !== "undefined"){
        let url = req.file.path;
        let filename = req.file.filename;
        updatedListing.image = {url,filename}; 
        await updatedListing.save();                                                   
    }
   
    req.flash("success", "Listing get updated");
    res.redirect(`/listings/${id}`);

};

module.exports.deleteListing = async (req,res) =>{
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
     req.flash("success", "Listining is Deleted");
    res.redirect("/listings");

};