const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const session = require("express-session");
const flash = require("connect-flash"); 

const path = require("path");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


app.use(flash());

const sessionOptions = {
    secret: "mysupersecretestring", 
    resave: false, 
    saveUninitialized: true
};

app.use(session(sessionOptions));



app.get("/register",(req,res) => {
    let {name = "anonymous"} = req.query;
    req.session.name = name;
    console.log(req.session.name);
    req.flash("success","user register succussfully");
    res.redirect("/hello");
});

app.get("/hello",(req,res) => {
    console.log(req.flash("success"));
    // msg : req.flash("success")
    res.render("page.ejs" , {name : req.session.name});
});

// app.get("/random",(req,res) => {
//     if(req.session.count) {
//         req.session.count++;
//     } else {
//         req.session.count = 1;
//     }    
//     res.send(`you send a request ${req.session.count} times`);
// });

// app.get("/test", (req, res) => {
//     res.send("Test Successful");
// });

const port = 8080;
app.use(cookieParser("secretcode"));

const users = require("./routes/user");
const posts = require("./routes/post");



//user
app.use("/users", users);

//post
app.use("/posts", posts);


// //cookie
// app.get("/getcookie", (req, res) => {
//     res.cookie("sunny", "karande");
//     res.send("sunny cookie");
// });

// app.get("/", (req, res) => {
//     console.dir(req.cookies);
//     res.send("I'm Cookie");
// });

// app.get("/greet", (req, res) => {
//     let { name = "anonymous" } = req.cookies;
//     res.send(`hii ${name}`);
// });

// app.get("/getsigncookies", (req, res) => {
//     res.cookie("makein", "india", { signed: true });
//     res.send("sigend cookie send");
// });

// app.get("/verify",(req,res) => {
//     console.log(req.signedCookies);
//     res.send("verify page");
// })


app.listen(port, () => {
    console.log(`server is listing on port ${port}`);
});