import { Router } from "express";
import { AdultController } from "./AdultController";
import { AdultRepository } from "./AdultRepository";
import { GetAdultsUseCase } from "../Application/GetAdultsUseCase";
import { GetAdultByIdUseCase } from "../Application/GetAdultByIdUseCase";
import { CreateAdultUseCase } from "../Application/CreateAdultUseCase";

const router = Router();

// Dependency Injection
const adultRepository = new AdultRepository();
const getAdultsUseCase = new GetAdultsUseCase(adultRepository);
const getAdultByIdUseCase = new GetAdultByIdUseCase(adultRepository);
const createAdultUseCase = new CreateAdultUseCase(adultRepository);
const adultController = new AdultController(
    getAdultsUseCase,
    getAdultByIdUseCase,
    createAdultUseCase
);

// Routes
/**
 * @swagger
 * /Adults:
 *   get:
 *     summary: Returns the list of all adults
 *     tags: [Adults]
 *     responses:
 *       200:
 *         description: The list of adults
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
router.get("/Adults", (req, res) => adultController.getAdults(req, res));

/**
 * @swagger
 * /Adults/{id}:
 *   get:
 *     summary: Get an adult by ID
 *     tags: [Adults]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The adult ID
 *     responses:
 *       200:
 *         description: The adult description by id
 *       404:
 *         description: The adult was not found
 */
router.get("/Adults/:id", (req, res) => adultController.getAdultById(req, res));

/**
 * @swagger
 * /Add/Adults:
 *   post:
 *     summary: Create a new adult
 *     tags: [Adults]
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
 *         description: The adult was successfully created
 */
router.post("/Add/Adults", (req, res) => adultController.createAdult(req, res));

export default router;
