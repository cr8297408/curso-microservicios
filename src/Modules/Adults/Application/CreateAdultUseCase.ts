import { IAdultRepository } from "../Domain/IAdultRepository";
import { Adult } from "../Domain/Adult";

export class CreateAdultUseCase {
    constructor(private repository: IAdultRepository) {}

    async execute(adult: Adult): Promise<Adult> {
        return this.repository.create(adult);
    }
}
