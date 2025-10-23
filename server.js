import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import router from "./routes/bookRoutes.js";
import readerRouter from "./routes/readerRoutes.js";
import borrowing from "./routes/borrowingRoutes.js";

dotenv.config();
const app = express();
const port = process.env.PORT;

connectDB();
app.use(express.json());

app.use("/api", router);
app.use("/api", readerRouter);
app.use("/api", borrowing);

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
