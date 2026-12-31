import cors from "cors";
import express from "express";
import { productRouter } from "./products/product.routes.ts";
import { errorHandler, notFoundHandler } from "./errors/errorHandler.ts";

const app = express();

const origin = (process.env.CORS_ORIGINS ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin,
  }),
);

app.use("/products", productRouter);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(3000, (error) => {
  if (error) throw error;
  console.log("API EN http://localhost:3000");
});
