import gamesModel from "../models/games.js";
import { v2 as cloudinary } from "cloudinary";

const gamesController = {};

//Select
gamesController.getAllGames = async (req, res) => {
  try {
    const games = await gamesModel.find();
    return res.status(200).json(games);
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//Insert
gamesController.insertGame = async (req, res) => {
  try {
    const { tittle, developer, genre, price, rating, available, platforms } =
      req.body;

    const newGame = new gamesModel({
      tittle,
      developer,
      genre,
      price,
      rating,
      available,
      platforms,
      image: req.file.path
    });
  } catch (error) {}
};
