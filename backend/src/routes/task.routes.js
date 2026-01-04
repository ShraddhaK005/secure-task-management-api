const express = require("express");
const router = express.Router();

const protect = require("../middlewares/auth.middleware");
const taskController = require("../controllers/task.controller");

//  All routes below are protected
router.use(protect);

// Create task
/**
 * @swagger
 * /api/v1/tasks:
 *   post:
 *     summary: Create a new task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title]
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Task created successfully
 */

router.post("/", taskController.createTask);

//  Get my tasks
router.get("/", taskController.getMyTasks);

//  Update task
router.put("/:id", taskController.updateTask);

// Delete task
router.delete("/:id", taskController.deleteTask);

module.exports = router;
