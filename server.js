const express = require("express");
const app = express();
const userRoutes = require("./routes/user.js");
const postRoutes = require("./routes/posts.js");
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");
// const cookieParser = require("cookie-parser");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const sessionOptions = {
    secret: "mysupersecretstring",
    resave: false,
    saveUninitialized: true,
}

app.use(session(sessionOptions));
app.use(flash());

app.get("/register", (req,res) => {
    let {name = "anonymous"} = req.query;
    req.session.name = name;

    // console.log(req.session.name);
    if(name == "anonymous") {
        req.flash("error", "user not registered");
    } else {
        req.flash("success", "user registered successfully");
    }

    res.redirect("/hello");
});

app.use((req,res,next) => {    //middleware
    res.locals.successMsg = req.flash("success");
    res.locals.errorMsg = req.flash("error");
    next();
})

app.get("/hello", (req,res) => {
    res.render("page.ejs", {name: req.session.name});
})

// app.get("/reqcount", (req,res) => {
//     if(req.session.count) {
//         req.session.count++;
//     } else {
//         req.session.count = 1
//     }
//     res.send(`You sent a request ${req.session.count} times`);
// })

/*
app.use("/users", userRoutes);
app.use("/posts", postRoutes);
*/

// app.use(cookieParser("secretcode"));

// //sene signed cookie
// app.get("/getsignedcookie", (req,res) => {
//     res.cookie("made-in", "India", {signed: true});
//     res.send("signed cookie sent");
// });

// //verify signed cookie
// app.get("/verify", (req,res) => {
//     console.log(req.signedCookies);
//     res.send("verified");
// })

// app.get("/getcookies", (req,res) => {
//     res.cookie("Greet","cookieee");
//     res.send("heyyo cookiw");
// });

// app.get("/cook", (req,res) => {
//     let {name = "anonymous"} = req.cookies;
//     res.send(`hi, I am ${name}`);
// })

// app.get("/", (req,res) => {
//     console.dir(req.cookies);
//     res.send("HI, i am root!");
// })



app.listen(3000, ()=> {
    console.log("Server is listening to 3000");
})