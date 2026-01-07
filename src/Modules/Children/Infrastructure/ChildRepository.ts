import { IChildRepository } from "../Domain/IChildRepository";
import { Child } from "../Domain/Child";
import { AppDataSource } from "../../../Shared/Infrastructure/Database/AppDataSource";
import { Repository } from "typeorm";

export class ChildRepository implements IChildRepository {
    private repository: Repository<Child>;

    constructor() {
        this.repository = AppDataSource.getRepository(Child);
    }

    async getAll(): Promise<Child[]> {
        return this.repository.find();
    }

    async getById(id: number): Promise<Child | null> {
        return this.repository.findOneBy({ id });
    }

    async create(child: Child): Promise<Child> {
        return this.repository.save(child);
    }
}
