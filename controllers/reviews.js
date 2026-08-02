const { Listing } = require("../models/listing");
const { Review } = require("../models/review");

const createReview = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  let newReview = new Review(req.body);
  newReview.author = req.user._id;
  listing.reviews.push(newReview);

  await newReview.save();
  await listing.save();
  req.flash("success", "new review is created");
  res.redirect(`/listings/${id}`);
};

const deleteReview = async (req, res) => {
  let { id, reviewId } = req.params;
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);
  req.flash("success", "listing is deleted");
  res.redirect(`/listings/${id}`);
};

module.exports = { createReview, deleteReview };
