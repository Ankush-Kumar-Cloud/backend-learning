
const Home = require("../models/home");

exports.getAddHome = (req, res, next) => {
  res.render("host/addHome",  {
    pageTitle: "Add Home to airbnb",
    currentPage: "Home",
  });
};


exports.getHostHomes = (req, res, next) => {
  Home.fetchAll((registeredHomes) =>
    res.render("host/host-home-list", {
      registeredHomes: registeredHomes,
      pageTitle: "Host Homes List",
      currentPage: "host-homes",
    })
  );
};



exports.postAddHomes = (req, res, next) => {
  const { houseName, price, location, rating, photoUrl } = req.body;

  const home = new Home(houseName, price, location, rating, photoUrl);

  home.save();

  
  console.log("Home Registration successful for:", req.body);
  res.render("store/home-added", {
    pageTitle: "Home Added Successfully",
    currentPage: "Home",
  });
};