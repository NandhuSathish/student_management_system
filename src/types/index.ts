import { Document, Types } from "mongoose";

// ─── Enums ───────────────────────────────────────────────

export enum Role {
  ADMIN = "admin",
  STUDENT = "student",
}

export enum TaskStatus {
  PENDING = "pending",
  COMPLETED = "completed",
  OVERDUE = "overdue",
}

// ─── Document Interfaces ─────────────────────────────────

export interface IAdmin extends Document {
  name: string;
  email: string;
  password: string;
  role: Role.ADMIN;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface IStudent extends Document {
  name: string;
  email: string;
  department: string;
  password: string;
  role: Role.STUDENT;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface ITask extends Document {
  title: string;
  description: string;
  dueDate: Date;
  status: TaskStatus;
  assignedTo: Types.ObjectId;
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

// ─── JWT Payload ─────────────────────────────────────────

export interface JwtPayload {
  id: string;
  role: Role;
}
