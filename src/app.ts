import express from "express";
import { pool } from "./db.ts";
import { productRouter } from "./products/product.routes.ts";
import { errorHandler, notFoundHandler } from "./errors/ErrorHandler.ts";

const app = express();

app.use("/products", productRouter);

// manejadores de errores
app.use(notFoundHandler);
app.use(errorHandler);

app.use(notFountHandler);
app.use(errorHandler);

app.listen(3000, (error) => {
  if (error) throw error;
  console.log("API EN http://localhost:3000");
});
