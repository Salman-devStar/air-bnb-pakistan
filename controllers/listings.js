const { Listing } = require("../models/listing");
const ExpressError = require("../utils/ExpressError");

const getAllListings = async (req, res) => {
  const allListing = await Listing.find({});
  res.render("listings/app.ejs", { allListing });
};

const createListing = async (req, res, next) => {
  if (!req.body) {
    throw new ExpressError("400", "please send valid data");
  }

  let { title, description, image, price, location, country } = req.body;

  let newListing = await Listing.create({
    title,
    description,
    image: {
      url: req.file.path,
      filename: req.file.filename,
    },
    price,
    location,
    country,
    owner: req.user._id,
  });
  req.flash("success", "new listing is created");
  res.redirect("/listings");
};

const renderNewform = (req, res) => {
  res.render("listings/new.ejs");
};

const getListingById = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");
  if (!listing) {
    req.flash("error", "listing not exists");
    return res.redirect("/listings");
  }
  res.render("listings/show.ejs", { listing });
};

const editListing = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "listing does not exists");
    return res.redirect("/listings");
  }
  let originalUrl = listing.image.url;
  originalUrl = originalUrl.replace("/upload", "/upload/w_250");
  res.render("listings/edit.ejs", { listing, originalUrl });
};

const updateListing = async (req, res) => {
  let { id } = req.params;
  let { title, description, image, price, location, country } = req.body;
  let listing = await Listing.findByIdAndUpdate(
    id,
    {
      title,
      description,
      price,
      location,
      country,
    },
    { new: true },
  );
  if (req.file) {
    listing.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
    await listing.save();
  }
  req.flash("success", "listing is edited");
  res.redirect(`/listings/${id}`);
};

const deleteListing = async (req, res) => {
  let { id } = req.params;
  let delListing = await Listing.findByIdAndDelete(id);
  req.flash("success", "listing is deleted");
  res.redirect("/listings");
};

module.exports = {
  getAllListings,
  getListingById,
  renderNewform,
  createListing,
  deleteListing,
  editListing,
  updateListing,
};
