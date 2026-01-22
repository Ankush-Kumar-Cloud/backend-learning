

module.exports = class Favourite {
  constructor(houseId) {
    this.houseId = houseId; 
  }
  

  save(){
    const db = getDB();
    return db.collection('favourites').insertOne(this);
  }


  static getFavourites() {
    const db = getDB();
    return db.collection('Favourite').find().toArray();

  }



  static deleteById(delHomeId, callback) {
  
  }
};
