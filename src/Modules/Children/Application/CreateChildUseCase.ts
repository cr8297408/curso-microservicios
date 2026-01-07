import { IChildRepository } from "../Domain/IChildRepository";
import { Child } from "../Domain/Child";

export class CreateChildUseCase {
    constructor(private repository: IChildRepository) {}

    async execute(child: Child): Promise<Child> {
        return this.repository.create(child);
    }
}
