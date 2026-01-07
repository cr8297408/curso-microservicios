import { EntitySchema } from "typeorm";
import { Child } from "../../Domain/Child";

export const ChildSchema = new EntitySchema<Child>({
    name: "Child",
    target: Child,
    columns: {
        id: {
            type: Number,
            primary: true,
            generated: true,
        },
        name: {
            type: String,
        },
        lastname: {
            type: String,
        },
        birthYear: {
            type: Number,
        },
        imageUrl: {
            type: String,
        },
    },
});
