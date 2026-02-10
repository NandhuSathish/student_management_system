import jwt from "jsonwebtoken";
import { env } from "../config";
import { JwtPayload, Role } from "../types";

export const generateToken = (id: string, role: Role): string => {
  return jwt.sign({ id, role } as JwtPayload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
  });
};

export const verifyToken = (token: string): JwtPayload => {
  return jwt.verify(token, env.JWT_SECRET) as JwtPayload;
};
