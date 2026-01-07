import "reflect-metadata";
import "dotenv/config";
import express from "express";
import { AppDataSource } from "./Shared/Infrastructure/Database/AppDataSource";
import adultRoutes from "./Modules/Adults/Infrastructure/AdultRoutes";
import childRoutes from "./Modules/Children/Infrastructure/ChildRoutes";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Routes
app.use(adultRoutes);
app.use(childRoutes);

AppDataSource.initialize()
    .then(() => {
        console.log("Data Source has been initialized!");
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("Error during Data Source initialization", err);
    });
