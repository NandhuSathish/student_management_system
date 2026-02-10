import { AdminRepository } from "../repositories/admin.repository";
import { StudentRepository } from "../repositories/student.repository";
import { ApiError, generateToken } from "../utils";
import { Role } from "../types";

export class AuthService {
  private adminRepo: AdminRepository;
  private studentRepo: StudentRepository;

  constructor() {
    this.adminRepo = new AdminRepository();
    this.studentRepo = new StudentRepository();
  }

  async adminLogin(
    email: string,
    password: string
  ): Promise<{ token: string }> {
    const admin = await this.adminRepo.findByEmail(email);
    if (!admin) {
      throw ApiError.unauthorized("Invalid email or password");
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      throw ApiError.unauthorized("Invalid email or password");
    }

    const token = generateToken(admin._id as string, Role.ADMIN);
    return { token };
  }

  async studentLogin(
    email: string,
    password: string
  ): Promise<{ token: string }> {
    const student = await this.studentRepo.findByEmail(email);
    if (!student) {
      throw ApiError.unauthorized("Invalid email or password");
    }

    const isMatch = await student.comparePassword(password);
    if (!isMatch) {
      throw ApiError.unauthorized("Invalid email or password");
    }

    const token = generateToken(student._id as string, Role.STUDENT);
    return { token };
  }
}
