import { Request, Response } from "express";
import { GetChildrenUseCase } from "../Application/GetChildrenUseCase";
import { GetChildByIdUseCase } from "../Application/GetChildByIdUseCase";
import { CreateChildUseCase } from "../Application/CreateChildUseCase";

export class ChildController {
    constructor(
        private getChildrenUseCase: GetChildrenUseCase,
        private getChildByIdUseCase: GetChildByIdUseCase,
        private createChildUseCase: CreateChildUseCase
    ) {}

    async getChildren(req: Request, res: Response) {
        try {
            const children = await this.getChildrenUseCase.execute();
            res.json(children);
        } catch (error) {
            res.status(500).json({ error: "Internal Server Error" });
        }
    }

    async getChildById(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            const child = await this.getChildByIdUseCase.execute(id);
            if (child) {
                res.json(child);
            } else {
                res.status(404).json({ error: "Child not found" });
            }
        } catch (error) {
            res.status(500).json({ error: "Internal Server Error" });
        }
    }

    async createChild(req: Request, res: Response) {
        try {
            const child = req.body;
            const newChild = await this.createChildUseCase.execute(child);
            res.json(newChild);
        } catch (error) {
            res.status(500).json({ error: "Internal Server Error" });
        }
    }
}
