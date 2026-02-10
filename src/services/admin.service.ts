import { StudentRepository } from "../repositories/student.repository";
import { TaskRepository } from "../repositories/task.repository";
import { ApiError } from "../utils";
import { IStudent, ITask } from "../types";

export class AdminService {
  private studentRepo: StudentRepository;
  private taskRepo: TaskRepository;

  constructor() {
    this.studentRepo = new StudentRepository();
    this.taskRepo = new TaskRepository();
  }

  // ─── Student Management ──────────────────────────────────

  async addStudent(data: {
    name: string;
    email: string;
    department: string;
    password: string;
  }): Promise<IStudent> {
    const existing = await this.studentRepo.findByEmail(data.email);
    if (existing) {
      throw ApiError.conflict("A student with this email already exists");
    }

    return this.studentRepo.create(data);
  }

  async getAllStudents(): Promise<IStudent[]> {
    return this.studentRepo.findAll();
  }

  // ─── Task Management ─────────────────────────────────────

  async assignTask(
    adminId: string,
    data: {
      title: string;
      description: string;
      dueDate: string;
      assignedTo: string;
    }
  ): Promise<ITask> {
    const student = await this.studentRepo.findById(data.assignedTo);
    if (!student) {
      throw ApiError.notFound("Student not found");
    }

    const task = await this.taskRepo.create({
      title: data.title,
      description: data.description,
      dueDate: new Date(data.dueDate),
      assignedTo: student._id,
      createdBy: adminId as unknown as ITask["createdBy"],
    });

    return this.taskRepo.findById(task._id as string) as Promise<ITask>;
  }

  async getAllTasks(): Promise<ITask[]> {
    return this.taskRepo.findAll();
  }

  async getTaskById(taskId: string): Promise<ITask> {
    const task = await this.taskRepo.findById(taskId);
    if (!task) {
      throw ApiError.notFound("Task not found");
    }
    return task;
  }
}
