const mongoose = require("mongoose");
const Restaurant = require("../models/Restaurant");
const Food = require("../models/Food");

// CREATE FOOD
const createFood = async (req, res) => {
  try {
    const { restaurantId } = req.params;
    const { _id, id, productId, foodId, name, price } = req.body;
    const rawCustomId = productId ?? id ?? foodId;
    const normalizedCustomId =
      rawCustomId !== undefined && rawCustomId !== null && String(rawCustomId).trim() !== ""
        ? String(rawCustomId).trim()
        : null;

    const restaurant = await Restaurant.findById(restaurantId);
    if (!restaurant) {
      return res.status(404).json({
        message: "Restaurant not found"
      });
    }

    if (!name || price === undefined) {
      return res.status(400).json({
        message: "Name and price are required"
      });
    }

    if (_id) {
      const existingByObjectId = await Food.findById(_id);
      if (existingByObjectId) {
        return res.status(409).json({
          message: "Product with this ID already exists"
        });
      }
    }

    if (normalizedCustomId !== null) {
      const orConditions = [{ productId: normalizedCustomId }];
      if (mongoose.isValidObjectId(normalizedCustomId)) {
        orConditions.push({ _id: normalizedCustomId });
      }
      const existingByCustomId = await Food.findOne({ $or: orConditions });
      if (existingByCustomId) {
        return res.status(409).json({
          message: "Product with this ID already exists"
        });
      }
    }

    const existingByName = await Food.findOne({
      restaurantId,
      name: { $regex: new RegExp(`^${name.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i") }
    });
    if (existingByName) {
      return res.status(409).json({
        message: "Product already exists for this restaurant"
      });
    }

    const foodData = {
      restaurantId,
      name,
      price
    };
    if (_id) foodData._id = _id;
    if (normalizedCustomId !== null) foodData.productId = normalizedCustomId;

    const food = await Food.create(foodData);

    res.status(201).json({
      message: "Food created",
      food
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Product with this ID already exists"
      });
    }

    console.error(error);
    res.status(400).json({
      message: "Invalid request"
    });
  }
};

// GET FOOD
const getFoods = async (req, res) => {
  try {
    const foods = await Food.find({
      restaurantId: req.params.restaurantId
    }).sort({
      createdAt: -1
    });

    res.json({
      foods
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      message: "Invalid restaurant ID"
    });
  }
};

module.exports = {
  createFood,
  getFoods
};
