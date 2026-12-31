import express from "express";
import { productRouter } from "./products/product.routes.ts";
import { errorHandler, notFoundHandler } from "./errors/errorHandler.ts";

const app = express();

app.use("/products", productRouter);

// manejadores de errores
app.use(notFoundHandler);
app.use(errorHandler);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(3000, (error) => {
  if (error) throw error;
  console.log("API EN http://localhost:3000");
});
