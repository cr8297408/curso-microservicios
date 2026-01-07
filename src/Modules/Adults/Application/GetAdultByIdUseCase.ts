import { IAdultRepository } from "../Domain/IAdultRepository";
import { Adult } from "../Domain/Adult";

export class GetAdultByIdUseCase {
    constructor(private repository: IAdultRepository) {}

    async execute(id: number): Promise<Adult | null> {
        return this.repository.getById(id);
    }
}
