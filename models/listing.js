const mongoose = require("mongoose");
const Review = require("./review.js")
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title :{
        type : String,
        required : true,
    },
    description : String,
    image: {
    filename: {
      type: String,
      default: "listingimage",
    },
    url: {
      type: String,
      default:
        "https://plus.unsplash.com/premium_photo-1712067481508-4bec248b7db2?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170",
      set: (v) =>
        v === ""
          ? "https://plus.unsplash.com/premium_photo-1712067481508-4bec248b7db2?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1170"
          : v,
    },
  },

    price :{
        type : Number,
        
    },
    location :{
        type : String,
    },
    country :{
        type : String,
        required : true,
    },
    reviews :[{
      type : Schema.Types.ObjectId,
      ref : "Review",
      
    }],
    owner :{
      type : Schema.Types.ObjectId,
      ref : "User",
      required : true,
    }
})

listingSchema.post("findOneAndDelete" , async (listing)=>{
  if(listing){
    await Review.deleteMany({_id :{$in : listing.reviews}})

  }
})

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;