import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoute.js";
import productRoute from "./routes/productRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoutes.js";
import adminRouter from "./routes/dashboardRouth.js";
import newsletterRouter from "./routes/newsletterRoute.js";
//App config------------------------

const app = express();
const port = process.env.PORT || 8080;
connectDB();
connectCloudinary();

//Middleware -------------------------

app.use(express.json());
app.use(cors());

//API end points--------------

app.use("/api/user", userRouter);
app.use("/api/product", productRoute);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);
app.use("/api/admin", adminRouter);
app.use("/api/newsletter", newsletterRouter);

app.get("/", (req, res) => {
  res.send("API IS WORKING");
});

app.listen(port, () => {
  console.log("server started on port : " + port);
});
