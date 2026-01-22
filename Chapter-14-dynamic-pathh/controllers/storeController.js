const Favourite = require("../models/favourite");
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

exports.postAddToFavourite = (req, res, next) => {
  console.log("Come to add to favourite", req.body);
  Favourite.addToFavourite(req.body.id, (error) => {
    if (error) {
      console.log("Error while making favourite:", error);
    }
    res.redirect("/favourites");
  });
};

exports.removeFromFavourites = (req, res, next) => {
  const homeId = req.params.homeId;

  Favourite.deleteById(homeId, (error) => {
    if (error) {
      console.log("Error");
    }
    res.redirect("/favourites");
    console.log(`this${homeId} home is removed`);
  });
};

exports.getFavouriteList = (req, res, next) => {
  Favourite.getFavourites((favourites) => {
    Home.fetchAll((registeredHomes) => {
      const favouriteHomes = registeredHomes.filter((home) =>
        favourites.includes(home._id)
      );
      res.render("store/favourites", {
        favouriteHomes: favouriteHomes,
        pageTitle: "My Favourites",
        currentPage: "favourites",
      });
    });
  });
};

exports.getHomeDetails = (req, res, next) => {
  const homeId = req.params.homeId;
  // console.log("this home at This id", homeId);
  Home.findById(homeId, (home) => {
    if (!home) {
      console.log("home is not found");
      res.redirect("/homes");
    } else {
      // console.log("Home Details Found", home);
      res.render("store/home-detail", {
        home: home,
        pageTitle: "Home Detail",
        currentPage: "Home",
      });
    }
  });
};
