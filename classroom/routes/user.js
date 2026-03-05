const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    // res.cookie("sunny","karande");
    res.send("GET user route");
});

router.post("/:id", (req, res) => {
    res.send("POST user route");
});


module.exports = router;