import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils";
import { JwtPayload, Role } from "../types";

// Extend Express Request to carry authenticated user info
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export const authenticateToken = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    next({ statusCode: 401, message: "Access token is missing" });
    return;
  }

  const token = header.split(" ")[1];

  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch {
    next({ statusCode: 401, message: "Invalid or expired token" });
  }
};

export const authorizeRole = (...roles: Role[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user || !roles.includes(req.user.role)) {
      next({ statusCode: 403, message: "Insufficient permissions" });
      return;
    }
    next();
  };
};
