import { TaskRepository } from "../repositories/task.repository";
import { ApiError } from "../utils";
import { ITask, TaskStatus } from "../types";

export class StudentService {
  private taskRepo: TaskRepository;

  constructor() {
    this.taskRepo = new TaskRepository();
  }

  async getMyTasks(studentId: string): Promise<ITask[]> {
    return this.taskRepo.findByStudentId(studentId);
  }

  async getTaskById(studentId: string, taskId: string): Promise<ITask> {
    const task = await this.taskRepo.findById(taskId);

    if (!task) {
      throw ApiError.notFound("Task not found");
    }

    if (task.assignedTo._id.toString() !== studentId) {
      throw ApiError.forbidden("You can only view your own tasks");
    }

    return task;
  }

  async markTaskCompleted(studentId: string, taskId: string): Promise<ITask> {
    const task = await this.taskRepo.findById(taskId);

    if (!task) {
      throw ApiError.notFound("Task not found");
    }

    if (task.assignedTo._id.toString() !== studentId) {
      throw ApiError.forbidden("You can only update your own tasks");
    }

    if (task.status === TaskStatus.COMPLETED) {
      throw ApiError.badRequest("Task is already completed");
    }

    const updated = await this.taskRepo.updateStatus(taskId, TaskStatus.COMPLETED);
    return updated as ITask;
  }
}
