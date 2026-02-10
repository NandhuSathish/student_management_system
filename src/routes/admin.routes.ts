import { Router } from "express";
import { AdminController } from "../controllers/admin.controller";
import { authenticateToken, authorizeRole, validate } from "../middlewares";
import { registerStudentSchema, createTaskSchema } from "../middlewares/schemas";
import { Role } from "../types";

const router = Router();
const adminController = new AdminController();

// All admin routes require authentication + admin role
router.use(authenticateToken, authorizeRole(Role.ADMIN));

// ─── Student Management ──────────────────────────────────

/**
 * @swagger
 * /admin/students:
 *   post:
 *     summary: Add a new student
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterStudentRequest'
 *     responses:
 *       201:
 *         description: Student created successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - properties:
 *                     data:
 *                       $ref: '#/components/schemas/Student'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden — admin only
 *       409:
 *         description: Email already exists
 */
router.post(
  "/students",
  validate(registerStudentSchema),
  adminController.addStudent.bind(adminController)
);

/**
 * @swagger
 * /admin/students:
 *   get:
 *     summary: Get all students
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: List of all students
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Student'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden — admin only
 */
router.get(
  "/students",
  adminController.getAllStudents.bind(adminController)
);

// ─── Task Management ─────────────────────────────────────

/**
 * @swagger
 * /admin/tasks:
 *   post:
 *     summary: Assign a task to a student
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateTaskRequest'
 *     responses:
 *       201:
 *         description: Task assigned successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - properties:
 *                     data:
 *                       $ref: '#/components/schemas/Task'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden — admin only
 *       404:
 *         description: Student not found
 */
router.post(
  "/tasks",
  validate(createTaskSchema),
  adminController.assignTask.bind(adminController)
);

/**
 * @swagger
 * /admin/tasks:
 *   get:
 *     summary: Get all tasks
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: List of all tasks
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Task'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden — admin only
 */
router.get(
  "/tasks",
  adminController.getAllTasks.bind(adminController)
);

/**
 * @swagger
 * /admin/tasks/{taskId}:
 *   get:
 *     summary: Get a task by ID
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: taskId
 *         required: true
 *         schema:
 *           type: string
 *         description: The task ID
 *     responses:
 *       200:
 *         description: Task details
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - properties:
 *                     data:
 *                       $ref: '#/components/schemas/Task'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden — admin only
 *       404:
 *         description: Task not found
 */
router.get(
  "/tasks/:taskId",
  adminController.getTaskById.bind(adminController)
);

export default router;
