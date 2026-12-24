import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import app from "./app";

mongoose
  .connect(process.env.MONGODB_URL as string)
  .then((data) => {
    console.log("MongoDB ga ulandi");
    const PORT = process.env.PORT ?? 3003;
    app.listen(PORT, function () {
      console.log(`Serverimmiz shu ${PORT} portda ishlitti...`);
    });
  })
  .catch((err) => console.log("MongoDBga ulanishda xato:", err));
