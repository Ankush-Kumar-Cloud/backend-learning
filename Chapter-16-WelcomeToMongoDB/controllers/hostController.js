const Home = require("../models/home");

exports.getAddHome = (req, res, next) => {
  res.render("host/edit-home", {
    pageTitle: "Add Home to airbnb",
    currentPage: "Home",
    editing: false,
  });
};

exports.getHostHomes = (req, res, next) => {
  Home.fetchAll().then(registeredHomes => {
    res.render("host/host-home-list", {
      registeredHomes: registeredHomes,
      pageTitle: "Host Homes List",     
      currentPage: "host-homes",
    })
  });


};

exports.getEditHome = (req, res, next) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing === "true";
  Home.findById(homeId).then((home) => {

    if (!home) {
      console.log("Home Not Found for Editing");
      res.redirect("/host/host-home-list");
    }
    console.log(`Home Id is ${homeId} and Editing Query is ${editing}`, home);
    res.render("host/edit-home", {
      home: home,
      pageTitle: "Edit Your Home",
      currentPage: "host-homes",
      editing: "editing",
    });
  });
};

exports.postAddHome = (req, res, next) => {
  const { houseName, price, location, rating, photoUrl, description } = req.body;
  const home = new Home(houseName, price, location, rating, photoUrl, description);
  home.save().then( () =>{
    console.log('Home is saved Successfully')
  })
  res.redirect("/host/host-home-list");
};


exports.postEditHome = (req, res, next) => {
  const { id, houseName, price, location, rating, photoUrl, description } = req.body;
  const home = new Home(houseName, price, location, rating, photoUrl, description, id);
  home.save().then(result =>{
    console.log('how is edited', result)
  });

  res.redirect("/host/host-home-list");
};



exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.deleteById(homeId).then(()=>{
    res.redirect("/host/host-home-list");
  }).catch(error =>{
   console("The error is in postDelete Section", error);
  })   
  
};