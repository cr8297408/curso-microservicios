import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Microservicios API",
      version: "1.0.0",
      description: "API for managing Adults and Children",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },
  apis: ["./src/Modules/**/Infrastructure/*Routes.ts"], // Path to the API docs
};

export const specs = swaggerJsdoc(options);
