const User = require("../models/user");

const renderSignupForm = (req, res) => {
  res.render("users/signup.ejs");
};

const signUp = async (req, res) => {
  try {
    let { username, email, password } = req.body;
    let newUser = new User({ email, username });
    let registeredUser = await User.register(newUser, password);
    req.login(registeredUser, (err) => {
      if (err) {
        return next(err);
      }
      req.flash("success", "signup successfully");
      res.redirect("/listings");
    });
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("/signup");
  }
};

const renderLoginForm = (req, res) => {
  res.render("users/login.ejs");
};

const logIn = async (req, res) => {
  req.flash("success", "welcome back!, you are logged in");
  let redirectUrl = res.locals.redirectUrl || "/listings";
  res.redirect(redirectUrl);
};

const logOut = (req, res, next) => {
  req.logOut((err) => {
    if (err) {
      return next(err);
    }
    req.flash("success", "you logged out");
    res.redirect("/listings");
  });
};
module.exports = { renderSignupForm, signUp, renderLoginForm, logIn, logOut };
