
const mongoose = require('mongoose');

const carSchema = mongoose.Schema(
  {
    carname: {
      type: String,
      required: true,
    },

    seat: {
      type: Number,
      required: true,
      default: 2,
    },

    price: {
      type: Number,
      required: true,
      default: 0,
    },

    image: {
      type: String
    },

      

  }
)


const CarProduct = mongoose.model("CarProduct", carSchema);

module.exports = CarProduct;