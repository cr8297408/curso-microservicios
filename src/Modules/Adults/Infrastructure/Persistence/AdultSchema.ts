import { EntitySchema } from "typeorm";
import { Adult } from "../../Domain/Adult";

export const AdultSchema = new EntitySchema<Adult>({
    name: "Adult",
    target: Adult,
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
