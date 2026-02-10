import { Request, Response, NextFunction } from "express";
import { AuthService } from "../services";
import { sendResponse } from "../utils";

const authService = new AuthService();

export class AuthController {
  async adminLogin(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { email, password } = req.body;
      const result = await authService.adminLogin(email, password);
      sendResponse(res, 200, "Admin logged in successfully", result);
    } catch (error) {
      next(error);
    }
  }

  async studentLogin(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { email, password } = req.body;
      const result = await authService.studentLogin(email, password);
      sendResponse(res, 200, "Student logged in successfully", result);
    } catch (error) {
      next(error);
    }
  }
}
