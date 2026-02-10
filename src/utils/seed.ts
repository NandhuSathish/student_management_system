import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import { Admin } from "../models";
import { env } from "../config";

const seedAdmin = async (): Promise<void> => {
  try {
    await mongoose.connect(env.MONGODB_URI);
    console.log("Connected to MongoDB");

    const existing = await Admin.findOne({ email: "admin@example.com" });
    if (existing) {
      console.log("Admin already exists, skipping seed");
    } else {
      await Admin.create({
        name: "Super Admin",
        email: "admin@example.com",
        password: "admin123",
      });
      console.log("Admin seeded successfully");
      console.log("  Email:    admin@example.com");
      console.log("  Password: admin123");
    }

    await mongoose.disconnect();
    console.log("Done");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  }
};

seedAdmin();
