import { Admin } from "../models";
import { IAdmin } from "../types";

export class AdminRepository {
  async findByEmail(email: string): Promise<IAdmin | null> {
    return Admin.findOne({ email }).select("+password");
  }

  async findById(id: string): Promise<IAdmin | null> {
    return Admin.findById(id);
  }

  async create(data: Partial<IAdmin>): Promise<IAdmin> {
    return Admin.create(data);
  }
}
