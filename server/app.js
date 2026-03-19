const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");

const category_Routes = require("./routes/category");
const product_Routes = require("./routes/product");

const app = express();
app.use(express.json());
app.use(cors()); // ✅ allow all origins

connectDB();

app.use("/api", category_Routes);
app.use("/api", product_Routes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
