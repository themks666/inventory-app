import express from "express";
import dotenv from "dotenv"
import cors from "cors";
import connect from "./utils/connect.js";
import userRouter from "./routes/user.route.js";
import categoryRoute from "./routes/category.route.js";
import supplierRoute from "./routes/supplier.route.js";
dotenv.config()
const app = express()
app.use(express.json())
app.use(
	cors({
		origin: "http://localhost:5173",
		credentials: true,
	})
);
app.use("/api/auth", userRouter)
app.use("/api/category", categoryRoute)
app.use("/api/supplier", supplierRoute)
app.listen(3000, ()=>{
  connect()
  console.log("running on port 3000");
})