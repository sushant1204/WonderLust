const express = require("express");
const app = express();
const env = require("dotenv").config();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const flash = require("connect-flash");
const multer  = require('multer');
const upload = multer({ dest: 'uploads/' });

console.log(process.env.name);



const ExpressError = require("./utils/expressError.js");
const User = require("./models/user.js");
const listings = require("./routes/listing.js");
const reviews = require("./routes/review.js");
const signup = require("./routes/signup.js");

const port = 3000;
const mongo_url = "mongodb://127.0.0.1:27017/wonderlust";

/* ------------------ VIEW ENGINE ------------------ */
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

/* ------------------ MIDDLEWARE ------------------ */
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

/* ------------------ SESSION ------------------ */
const sessionOptions = {
    secret: "mysupersecretecode",
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    },
};

app.use(session(sessionOptions)); 
app.use(flash());                

/* ------------------ PASSPORT ------------------ */
app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

//flash
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user; // ⭐ extremely useful later
    next();
});


/* ------------------ DATABASE ------------------ */
mongoose
    .connect(mongo_url)
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.log(err));

/* ------------------ ROUTES ------------------ */
app.get("/", (req, res) => {
    res.send("hii, I am Root");
});

app.use("/listings", listings);
app.use("/listings/:id/reviews", reviews);
app.use("/", signup);

/* ------------------ 404 ------------------ */
app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

/* ------------------ ERROR HANDLER ------------------ */
app.use((err, req, res, next) => {
    let { status = 500 } = err;
    res.status(status).render("listings/error.ejs", { err });
});

/* ------------------ SERVER ------------------ */
app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});
