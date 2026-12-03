const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
  {
    productId: {
      type: String,
      trim: true,
      unique: true,
      sparse: true
    },
    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Food", foodSchema);
