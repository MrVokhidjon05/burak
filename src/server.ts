import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";

mongoose
  .connect(process.env.MONGODB_URL as string)
  .then(() => {
    console.log("MongoDB ga ulandi");
    console.log("Server shu portda yuritti:", process.env.PORT);
  })
  .catch((err) => console.log("MongoDB ga ulanishda xato:", err));
