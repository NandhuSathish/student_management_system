import { Schema, model } from "mongoose";
import { ITask, TaskStatus } from "../types";

const taskSchema = new Schema<ITask>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters"],
      maxlength: [150, "Title must not exceed 150 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      minlength: [5, "Description must be at least 5 characters"],
      maxlength: [1000, "Description must not exceed 1000 characters"],
    },
    dueDate: {
      type: Date,
      required: [true, "Due date is required"],
      validate: {
        validator(value: Date): boolean {
          return value > new Date();
        },
        message: "Due date must be in the future",
      },
    },
    status: {
      type: String,
      enum: Object.values(TaskStatus),
      default: TaskStatus.PENDING,
    },
    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: "Student",
      required: [true, "Assigned student is required"],
      index: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "Admin",
      required: [true, "Creator (admin) is required"],
      index: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

// ─── Auto-mark overdue tasks on find queries ─────────────

taskSchema.pre(/^find/, async function () {
  const now = new Date();
  const model = this.model;

  await model.updateMany(
    {
      dueDate: { $lt: now },
      status: TaskStatus.PENDING,
    },
    {
      $set: { status: TaskStatus.OVERDUE },
    }
  );
});

export const Task = model<ITask>("Task", taskSchema);
