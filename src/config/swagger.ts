import swaggerJsdoc from "swagger-jsdoc";
import { env } from "./env";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Student Management System API",
      version: "1.0.0",
      description:
        "A production-ready REST API for managing students and tasks with JWT authentication and role-based access control.",
      contact: {
        name: "API Support",
      },
    },
    servers: [
      {
        url: `http://localhost:${env.PORT}/api`,
        description: "Development server",
      },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Enter your JWT token",
        },
      },
      schemas: {
        // ─── Request Schemas ───────────────────────
        LoginRequest: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: {
              type: "string",
              format: "email",
              example: "admin@example.com",
            },
            password: {
              type: "string",
              minLength: 6,
              example: "admin123",
            },
          },
        },
        RegisterStudentRequest: {
          type: "object",
          required: ["name", "email", "department", "password"],
          properties: {
            name: {
              type: "string",
              example: "John Doe",
            },
            email: {
              type: "string",
              format: "email",
              example: "john@example.com",
            },
            department: {
              type: "string",
              example: "Computer Science",
            },
            password: {
              type: "string",
              minLength: 6,
              example: "student123",
            },
          },
        },
        CreateTaskRequest: {
          type: "object",
          required: ["title", "description", "dueDate", "assignedTo"],
          properties: {
            title: {
              type: "string",
              example: "Complete Assignment 1",
            },
            description: {
              type: "string",
              example: "Solve all problems from Chapter 3",
            },
            dueDate: {
              type: "string",
              format: "date-time",
              example: "2026-03-01T23:59:59.000Z",
            },
            assignedTo: {
              type: "string",
              example: "65a1b2c3d4e5f6a7b8c9d0e1",
            },
          },
        },

        // ─── Response Schemas ──────────────────────
        Admin: {
          type: "object",
          properties: {
            _id: { type: "string" },
            name: { type: "string" },
            email: { type: "string" },
            role: { type: "string", enum: ["admin"] },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        Student: {
          type: "object",
          properties: {
            _id: { type: "string" },
            name: { type: "string" },
            email: { type: "string" },
            department: { type: "string" },
            role: { type: "string", enum: ["student"] },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        Task: {
          type: "object",
          properties: {
            _id: { type: "string" },
            title: { type: "string" },
            description: { type: "string" },
            dueDate: { type: "string", format: "date-time" },
            status: {
              type: "string",
              enum: ["pending", "completed", "overdue"],
            },
            assignedTo: { $ref: "#/components/schemas/Student" },
            createdBy: { $ref: "#/components/schemas/Admin" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        TokenResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: true },
            message: { type: "string" },
            data: {
              type: "object",
              properties: {
                token: { type: "string" },
              },
            },
          },
        },
        SuccessResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: true },
            message: { type: "string" },
            data: { type: "object" },
          },
        },
        ErrorResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: false },
            message: { type: "string" },
          },
        },
      },
    },
    tags: [
      { name: "Auth", description: "Authentication endpoints" },
      { name: "Admin", description: "Admin-only endpoints" },
      { name: "Student", description: "Student-only endpoints" },
    ],
  },
  apis: ["./src/routes/*.ts"],
};

export const swaggerSpec = swaggerJsdoc(options);
