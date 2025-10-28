import { defineConfig } from "drizzle-kit";

export default defineConfig({
    dialect: "postgresql",
    schema: "./configs/schema.jsx",
    dbCredentials: {
        url: process.env.DATABASE_URL,

    }
});
