const express = require("express");
const router = express.Router();
const asyncWrap = require("../utils/asyncWrap");
const ExpressError = require("../utils/ExpressError");
const { listingSchema } = require("../schema.js");
const { Listing } = require("../models/listing.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");

const upload = multer({ storage });
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");

const {
  getAllListings,
  createListing,
  getListingById,
  renderNewform,
  deleteListing,
  editListing,
  updateListing,
} = require("../controllers/listings.js");

router
  .route("/")
  .get(asyncWrap(getAllListings))
  .post(
    isLoggedIn,
    validateListing,
    upload.single("image"),
    asyncWrap(createListing),
  );

router.get("/new", isLoggedIn, renderNewform);

router
  .route("/:id")
  .get(asyncWrap(getListingById))
  .patch(
    isLoggedIn,
    isOwner,
    upload.single("image"),
    validateListing,
    asyncWrap(updateListing),
  )
  .delete(isLoggedIn, isOwner, asyncWrap(deleteListing));

router.get("/:id/edit", isLoggedIn, isOwner, asyncWrap(editListing));

module.exports = router;
