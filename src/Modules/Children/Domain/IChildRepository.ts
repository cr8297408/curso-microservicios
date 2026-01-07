import { Child } from "./Child";

export interface IChildRepository {
    getAll(): Promise<Child[]>;
    getById(id: number): Promise<Child | null>;
    create(child: Child): Promise<Child>;
}
