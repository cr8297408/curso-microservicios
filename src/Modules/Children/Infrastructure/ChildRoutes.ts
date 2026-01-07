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
router.get("/Children", (req, res) => childController.getChildren(req, res));
router.get("/Children/:id", (req, res) => childController.getChildById(req, res));
router.post("/Add/Children", (req, res) => childController.createChild(req, res));

export default router;
