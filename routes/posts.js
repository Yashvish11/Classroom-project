const express = require("express");
const router = express.Router();

//Index - Posts
router.get("/" ,(req,res) => {
    res.send("GET for posts");
});

//Show - Posts
router.get("/:id", (req,res) => {
    res.send("Get for id of posts");
})

//Post - Posts
router.post("/", (req,res) => {
    res.send("Post for posts");
})

//Delete - Posts
router.delete("/:id", (req,res) => {
    res.send("DELETE for post id");
});

module.exports = router;