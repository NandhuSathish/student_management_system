import { Task } from "../models";
import { ITask, TaskStatus } from "../types";

export class TaskRepository {
  async create(data: Partial<ITask>): Promise<ITask> {
    return Task.create(data);
  }

  async findById(id: string): Promise<ITask | null> {
    return Task.findById(id)
      .populate("assignedTo", "name email department")
      .populate("createdBy", "name email");
  }

  async findByStudentId(studentId: string): Promise<ITask[]> {
    return Task.find({ assignedTo: studentId })
      .populate("createdBy", "name email")
      .sort({ dueDate: 1 });
  }

  async findAll(): Promise<ITask[]> {
    return Task.find()
      .populate("assignedTo", "name email department")
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });
  }

  async updateStatus(id: string, status: TaskStatus): Promise<ITask | null> {
    return Task.findByIdAndUpdate(id, { status }, { new: true })
      .populate("assignedTo", "name email department")
      .populate("createdBy", "name email");
  }
}
