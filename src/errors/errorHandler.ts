import type { NextFunction, Request, Response } from "express";
import { AppError } from "./AppError.ts";

export function notFoundHandler(req: Request, res: Response) {
  throw new AppError("Ruta no encontrado", 404);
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
