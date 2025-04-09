import app from "./app.js";
import dontenv from "dotenv";
import connectDB from "./db/db.js";

dontenv.config({
  path: "./.env",
});

const PORT = process.env.PORT || 8000;
process.setMaxListeners(15);

//connecting to DB;
connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`server is running on port ${PORT}`));
  })
  .catch((error) => {
    console.log("MongoDB connection error: ", error);
    process.exit(1);
  });
