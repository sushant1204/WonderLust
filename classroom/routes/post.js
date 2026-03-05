const express = require("express");
const router = express.Router();

router.get("/",(req,res) => {
    console.log("GET post route");
    res.send("GET post route");   
});

router.post("/:id",(req,res) => {
    res.send("POST post route with ID: " + req.params.id);
});

module.exports = router;