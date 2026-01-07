import { IChildRepository } from "../Domain/IChildRepository";
import { Child } from "../Domain/Child";

export class GetChildByIdUseCase {
    constructor(private repository: IChildRepository) {}

    async execute(id: number): Promise<Child | null> {
        return this.repository.getById(id);
    }
}
