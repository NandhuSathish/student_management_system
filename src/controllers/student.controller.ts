import { Request, Response, NextFunction } from "express";
import { StudentService } from "../services/student.service";
import { sendResponse } from "../utils";

const studentService = new StudentService();

export class StudentController {
  async getMyTasks(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const studentId = req.user!.id;
      const tasks = await studentService.getMyTasks(studentId);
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
      const studentId = req.user!.id;
      const task = await studentService.getTaskById(studentId, req.params.taskId);
      sendResponse(res, 200, "Task retrieved successfully", task);
    } catch (error) {
      next(error);
    }
  }

  async markTaskCompleted(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const studentId = req.user!.id;
      const task = await studentService.markTaskCompleted(studentId, req.params.taskId);
      sendResponse(res, 200, "Task marked as completed", task);
    } catch (error) {
      next(error);
    }
  }
}
