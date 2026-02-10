import { Request, Response, NextFunction } from "express";
import { AdminService } from "../services/admin.service";
import { sendResponse } from "../utils";

const adminService = new AdminService();

export class AdminController {
  // ─── Student Management ──────────────────────────────────

  async addStudent(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const student = await adminService.addStudent(req.body);
      sendResponse(res, 201, "Student added successfully", student);
    } catch (error) {
      next(error);
    }
  }

  async getAllStudents(
    _req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const students = await adminService.getAllStudents();
      sendResponse(res, 200, "Students retrieved successfully", students);
    } catch (error) {
      next(error);
    }
  }

  // ─── Task Management ─────────────────────────────────────

  async assignTask(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const adminId = req.user!.id;
      const task = await adminService.assignTask(adminId, req.body);
      sendResponse(res, 201, "Task assigned successfully", task);
    } catch (error) {
      next(error);
    }
  }

  async getAllTasks(
    _req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const tasks = await adminService.getAllTasks();
      sendResponse(res, 200, "Tasks retrieved successfully", tasks);
    } catch (error) {
      next(error);
    }
  }

  async getTaskById(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const task = await adminService.getTaskById(req.params.taskId);
      sendResponse(res, 200, "Task retrieved successfully", task);
    } catch (error) {
      next(error);
    }
  }
}
