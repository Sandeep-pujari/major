const express = require("express");
const app = express();
const router = express.Router();


router.get("/" , (req , res)=>{
    res.send("get user")
})

router.get("/:id" , (req , res)=>{
    res.send("get user id ")
})

module.exports = router;