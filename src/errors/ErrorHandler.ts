import type { NextFunction, Request, Response } from "express";
import { AppError } from "./AppError.ts";

export function notFoundHandler() {
  throw new AppError("Ruta no encontrada", 404);
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: err.message });
  }
  console.error(err);
  res.status(500).json({ error: "Error interno del servidor" });
}
