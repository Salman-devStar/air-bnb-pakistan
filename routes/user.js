const express = require("express");
const router = express.Router();
const User = require("../models/user");
const asyncWrap = require("../utils/asyncWrap");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware");

const {
  renderSignupForm,
  signUp,
  renderLoginForm,
  logIn,
  logOut,
} = require("../controllers/users");

router.route("/signup").get(renderSignupForm).post(asyncWrap(signUp));

router
  .route("/login")
  .get(renderLoginForm)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    logIn,
  );

router.get("/logout", logOut);

module.exports = router;
