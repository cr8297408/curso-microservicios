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
router.get("/Adults", (req, res) => adultController.getAdults(req, res));
router.get("/Adults/:id", (req, res) => adultController.getAdultById(req, res));
router.post("/Add/Adults", (req, res) => adultController.createAdult(req, res));

export default router;
