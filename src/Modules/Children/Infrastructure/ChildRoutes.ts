import { Router } from "express";
import { ChildController } from "./ChildController";
import { ChildRepository } from "./ChildRepository";
import { GetChildrenUseCase } from "../Application/GetChildrenUseCase";
import { GetChildByIdUseCase } from "../Application/GetChildByIdUseCase";
import { CreateChildUseCase } from "../Application/CreateChildUseCase";

const router = Router();

// Dependency Injection
const childRepository = new ChildRepository();
const getChildrenUseCase = new GetChildrenUseCase(childRepository);
const getChildByIdUseCase = new GetChildByIdUseCase(childRepository);
const createChildUseCase = new CreateChildUseCase(childRepository);
const childController = new ChildController(
    getChildrenUseCase,
    getChildByIdUseCase,
    createChildUseCase
);

// Routes
/**
 * @swagger
 * /Children:
 *   get:
 *     summary: Returns the list of all children
 *     tags: [Children]
 *     responses:
 *       200:
 *         description: The list of children
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   name:
 *                     type: string
 *                   lastname:
 *                     type: string
 *                   birthYear:
 *                     type: integer
 *                   imageUrl:
 *                     type: string
 */
router.get("/Children", (req, res) => childController.getChildren(req, res));

/**
 * @swagger
 * /Children/{id}:
 *   get:
 *     summary: Get a child by ID
 *     tags: [Children]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The child ID
 *     responses:
 *       200:
 *         description: The child description by id
 *       404:
 *         description: The child was not found
 */
router.get("/Children/:id", (req, res) => childController.getChildById(req, res));

/**
 * @swagger
 * /Add/Children:
 *   post:
 *     summary: Create a new child
 *     tags: [Children]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               lastname:
 *                 type: string
 *               birthYear:
 *                 type: integer
 *               imageUrl:
 *                 type: string
 *     responses:
 *       200:
 *         description: The child was successfully created
 */
router.post("/Add/Children", (req, res) => childController.createChild(req, res));

export default router;
