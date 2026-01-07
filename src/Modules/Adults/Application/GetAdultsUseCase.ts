import { IAdultRepository } from "../Domain/IAdultRepository";
import { Adult } from "../Domain/Adult";

export class GetAdultsUseCase {
    constructor(private repository: IAdultRepository) {}

    async execute(): Promise<Adult[]> {
        return this.repository.getAll();
    }
}
