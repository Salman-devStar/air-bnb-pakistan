const express = require("express");
const router = express.Router({ mergeParams: true });
const asyncWrap = require("../utils/asyncWrap");
const { reviewSchema } = require("../schema");

const {
  validateReview,
  isLoggedIn,
  isReviewAuthor,
} = require("../middleware.js");

const { createReview, deleteReview } = require("../controllers/reviews.js");

// reviews POST REQUEST
router.post("/", isLoggedIn, validateReview, asyncWrap(createReview));

// reviews DELETE REQUEST
router.delete("/:reviewId", isReviewAuthor, deleteReview);

module.exports = router;
