import { Router } from "express";
import { StudentController } from "../controllers/student.controller";
import { authenticateToken, authorizeRole } from "../middlewares";
import { Role } from "../types";

const router = Router();
const studentController = new StudentController();

// All student routes require authentication + student role
router.use(authenticateToken, authorizeRole(Role.STUDENT));

// ─── Task Endpoints ──────────────────────────────────────

/**
 * @swagger
 * /student/tasks:
 *   get:
 *     summary: View all tasks assigned to the logged-in student
 *     tags: [Student]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: List of assigned tasks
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
 *         description: Forbidden — student only
 */
router.get(
  "/tasks",
  studentController.getMyTasks.bind(studentController)
);

/**
 * @swagger
 * /student/tasks/{taskId}:
 *   get:
 *     summary: View a specific task's details and status
 *     tags: [Student]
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
 *         description: Forbidden — not your task
 *       404:
 *         description: Task not found
 */
router.get(
  "/tasks/:taskId",
  studentController.getTaskById.bind(studentController)
);

/**
 * @swagger
 * /student/tasks/{taskId}/complete:
 *   patch:
 *     summary: Mark a task as completed
 *     tags: [Student]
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
 *         description: Task marked as completed
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - properties:
 *                     data:
 *                       $ref: '#/components/schemas/Task'
 *       400:
 *         description: Task already completed
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden — not your task
 *       404:
 *         description: Task not found
 */
router.patch(
  "/tasks/:taskId/complete",
  studentController.markTaskCompleted.bind(studentController)
);

export default router;
