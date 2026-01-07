import "reflect-metadata";
import { DataSource } from "typeorm";
import * as path from "path";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 5432,
    username: process.env.DB_USERNAME || "postgres",
    password: process.env.DB_PASSWORD || "password",
    database: process.env.DB_NAME || "microservicios",
    synchronize: true,
    logging: false,
    entities: [
        path.join(__dirname, "../../../Modules/**/Infrastructure/Persistence/*Schema.ts"),
        path.join(__dirname, "../../../Modules/**/Infrastructure/Persistence/*Schema.js")
    ],
    migrations: [],
    subscribers: [],
});
