import { IChildRepository } from "../Domain/IChildRepository";
import { Child } from "../Domain/Child";

export class GetChildrenUseCase {
    constructor(private repository: IChildRepository) {}

    async execute(): Promise<Child[]> {
        return this.repository.getAll();
    }
}
