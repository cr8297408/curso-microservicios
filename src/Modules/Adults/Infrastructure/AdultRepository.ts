import { IAdultRepository } from "../Domain/IAdultRepository";
import { Adult } from "../Domain/Adult";
import { AppDataSource } from "../../../Shared/Infrastructure/Database/AppDataSource";
import { Repository } from "typeorm";

export class AdultRepository implements IAdultRepository {
    private repository: Repository<Adult>;

    constructor() {
        this.repository = AppDataSource.getRepository(Adult);
    }

    async getAll(): Promise<Adult[]> {
        return this.repository.find();
    }

    async getById(id: number): Promise<Adult | null> {
        return this.repository.findOneBy({ id });
    }

    async create(adult: Adult): Promise<Adult> {
        return this.repository.save(adult);
    }
}
