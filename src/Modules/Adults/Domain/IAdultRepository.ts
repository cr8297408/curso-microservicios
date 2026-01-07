import { Adult } from "./Adult";

export interface IAdultRepository {
    getAll(): Promise<Adult[]>;
    getById(id: number): Promise<Adult | null>;
    create(adult: Adult): Promise<Adult>;
}
