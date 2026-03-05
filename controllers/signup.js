const User = require("../models/user.js");

module.exports.showSignupPage = (req, res) => {
    res.render("./users/signup.ejs");
};

module.exports.signup = async (req, res, next) => {
    let { email, username, password } = req.body;
    let newUser = new User({
        email: email,
        username: username,
    });
    let registeredUser = await User.register(newUser, password);
    console.log(registeredUser);
    req.login(registeredUser, (err) => {
        if (err) {
            return next(err);
        }
        console.log(req.session.redirectUrl);
        res.redirect("/listings");
    })
};

module.exports.loginPage = (req, res) => {
    res.render("./users/login.ejs");
};

module.exports.login = async (req, res) => {
    req.flash("success", "Welcome back!");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};

module.exports.logOut = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }

        req.flash("success", "you are logout ");
        res.redirect("/listings");
    })
};