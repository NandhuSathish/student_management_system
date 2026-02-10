import { z } from "zod";

export const createTaskSchema = z.object({
  title: z
    .string({ required_error: "Title is required" })
    .min(3, "Title must be at least 3 characters")
    .max(150, "Title must not exceed 150 characters")
    .trim(),
  description: z
    .string({ required_error: "Description is required" })
    .min(5, "Description must be at least 5 characters")
    .max(1000, "Description must not exceed 1000 characters")
    .trim(),
  dueDate: z
    .string({ required_error: "Due date is required" })
    .datetime({ message: "Due date must be a valid ISO date string" })
    .refine((val) => new Date(val) > new Date(), {
      message: "Due date must be in the future",
    }),
  assignedTo: z
    .string({ required_error: "Assigned student ID is required" })
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid student ID format"),
});
