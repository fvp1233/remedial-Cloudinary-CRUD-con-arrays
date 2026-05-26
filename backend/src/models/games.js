/*
tittle,
developer,
genre,
image,
price,
rating,
cover,
available,
platforms:{
    platform_name
}
*/
import { Schema, model } from "mongoose";

const gameSchema = new Schema(
  {
    tittle: {
      type: String,
    },
    developer: {
      type: String,
    },
    genre: {
      type: String,
    },
    image: [
      {
        public_id: {
          type: String,
        },
        image_path: {
          type: String,
        },
        image_id: {
            type: Number
        }
        
      },
    ],
    price: {
      type: Number,
    },
    rating: {
      type: Number,
    },
    cover: {
      type: String,
    },
    available: {
      type: Boolean,
    },
    platforms: [
      {
        platform_name: {
          type: String,
        },
      },
    ],
  },
  {
    timestamps: true,
    strict: false,
  },
);
export default model("games", gameSchema);
