import express from "express";
import getDashboardData from "../controllers/dashboardController.js";
import adminAuth from "../middleware/adminAuth.js";

const adminRouter = express.Router();

adminRouter.get("/dashboard", getDashboardData);

export default adminRouter;
