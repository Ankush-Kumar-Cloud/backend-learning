const Home = require("../models/home");

exports.getHomes = (req, res, next) => {
  const registeredHomes = Home.fetchAll((registeredHomes) => {
    res.render("store/home-list", {
      registeredHomes: registeredHomes,
      pageTitle: "Home List",
      currentPage: "Home",
    });
  });
};

exports.getIndex = (req, res, next) => {
  const registeredHomes = Home.fetchAll((registeredHomes) => {
    res.render("store/index", {
      registeredHomes: registeredHomes,
      pageTitle: "airbnb Home",
      currentPage: "index",
    });
  });
};

exports.getBooking = (req, res, next) => {
  res.render("store/booking", {
    pageTitle: "My Booking",
    currentPage: "booking",
  });
};

exports.getFavourite = (req, res, next) => {
  const registeredHomes = Home.fetchAll((registeredHomes) => {
    res.render("store/favourite-list", {
      registeredHomes: registeredHomes,
      pageTitle: "My Favourite",
      currentPage: "favourite-list",
    });
  });
};

exports.getHomeDetails = (req, res, next) => {
  const homeId = req.params.homeId;
  console.log(`home id is ${homeId}`);
  Home.find(homeId, home => {
    if (!home) {
      console.log("Home Not Found");
      res.redirect("/homes");
    } else {
      res.render("store/home-details", {
        pageTitle: "Home Detalis",
        currentPage: "Home",
      });
    }
  });
};
