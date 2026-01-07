import { Request, Response } from "express";
import { GetAdultsUseCase } from "../Application/GetAdultsUseCase";
import { GetAdultByIdUseCase } from "../Application/GetAdultByIdUseCase";
import { CreateAdultUseCase } from "../Application/CreateAdultUseCase";

export class AdultController {
    constructor(
        private getAdultsUseCase: GetAdultsUseCase,
        private getAdultByIdUseCase: GetAdultByIdUseCase,
        private createAdultUseCase: CreateAdultUseCase
    ) {}

    async getAdults(req: Request, res: Response) {
        try {
            const adults = await this.getAdultsUseCase.execute();
            res.json(adults);
        } catch (error) {
            res.status(500).json({ error: "Internal Server Error" });
        }
    }

    async getAdultById(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            const adult = await this.getAdultByIdUseCase.execute(id);
            if (adult) {
                res.json(adult);
            } else {
                res.status(404).json({ error: "Adult not found" });
            }
        } catch (error) {
            res.status(500).json({ error: "Internal Server Error" });
        }
    }

    async createAdult(req: Request, res: Response) {
        try {
            const adult = req.body;
            const newAdult = await this.createAdultUseCase.execute(adult);
            res.json(newAdult);
        } catch (error) {
            res.status(500).json({ error: "Internal Server Error" });
        }
    }
}
