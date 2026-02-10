import { Student } from "../models";
import { IStudent } from "../types";

export class StudentRepository {
  async findByEmail(email: string): Promise<IStudent | null> {
    return Student.findOne({ email }).select("+password");
  }

  async findById(id: string): Promise<IStudent | null> {
    return Student.findById(id);
  }

  async create(data: Partial<IStudent>): Promise<IStudent> {
    return Student.create(data);
  }

  async findAll(): Promise<IStudent[]> {
    return Student.find();
  }
}
