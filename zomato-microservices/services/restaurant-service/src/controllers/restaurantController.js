const mongoose = require("mongoose");
const Restaurant = require("../models/Restaurant");

// CREATE RESTAURANT
const createRestaurant = async (req, res) => {
  try {
    const { _id, id, restaurantId, name, address } = req.body;
    const rawCustomId = restaurantId ?? id;
    const normalizedCustomId =
      rawCustomId !== undefined && rawCustomId !== null && String(rawCustomId).trim() !== ""
        ? String(rawCustomId).trim()
        : null;

    if (!name || !address) {
      return res.status(400).json({
        message: "Name and address are required"
      });
    }

    if (_id) {
      const existingByObjectId = await Restaurant.findById(_id);
      if (existingByObjectId) {
        return res.status(409).json({
          message: "Restaurant with this ID already exists"
        });
      }
    }

    if (normalizedCustomId !== null) {
      const orConditions = [{ restaurantId: normalizedCustomId }];
      if (mongoose.isValidObjectId(normalizedCustomId)) {
        orConditions.push({ _id: normalizedCustomId });
      }
      const existingByCustomId = await Restaurant.findOne({ $or: orConditions });
      if (existingByCustomId) {
        return res.status(409).json({
          message: "Restaurant with this ID already exists"
        });
      }
    }

    const restaurantData = {
      name,
      address
    };
    if (_id) restaurantData._id = _id;
    if (normalizedCustomId !== null) restaurantData.restaurantId = normalizedCustomId;

    const restaurant = await Restaurant.create(restaurantData);

    res.status(201).json({
      message: "Restaurant created",
      restaurant
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Restaurant with this ID already exists"
      });
    }

    console.error(error);
    res.status(500).json({
      message: "Server error"
    });
  }
};

// GET RESTAURANTS
const getRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find().sort({
      createdAt: -1
    });

    res.json({
      restaurants
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error"
    });
  }
};

// GET ONE RESTAURANT
const getRestaurantById = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant) {
      return res.status(404).json({
        message: "Restaurant not found"
      });
    }

    res.json({
      restaurant
    });
  } catch (error) {
    return res.status(400).json({
      message: "Invalid restaurant ID"
    });
  }
};

module.exports = {
  createRestaurant,
  getRestaurants,
  getRestaurantById
};
