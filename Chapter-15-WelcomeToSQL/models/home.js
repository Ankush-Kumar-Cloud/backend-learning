const database = require("../utils/databaseUtill");

module.exports = class Home {
  constructor(houseName, price, location, rating, photoUrl, description, id) {
    this.houseName = houseName;
    this.price = price;
    this.location = location;
    this.rating = rating;
    this.photoUrl = photoUrl;
    this.description = description;
    this.id = id;
  }

  save() {
    if (this.id) { // update
      return database.execute('UPDATE homes SET houseName=?, price=?, location=?, rating=?, photoUrl=?, description=? WHERE id=?', [this.houseName, this.price, this.location, this.rating, this.photoUrl, this.description, this.id]);

    } else { // insert
      return database.execute('INSERT INTO homes (houseName, price, location, rating, photoUrl, description) VALUES (?, ?, ?, ?, ?, ?)', [this.houseName, this.price, this.location, this.rating, this.photoUrl, this.description]);
    }
  }

  static fetchAll() {
    return database.execute("SELECT * FROM homes");
  }

  static findById(homeId, callback) {
    return database.execute('SELECT * FROM homes WHERE id=?',[homeId]);
  }

  static deleteById(homeId, callback) {
    return database.execute('DELETE FROM homes WHERE id=?', [homeId]);
  }
};
