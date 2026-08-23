import "dotenv/config";

const config = {
  PORT: process.env.PORT || 3000,
  DB_NAME: process.env.DB_NAME || "blogapp",
  DB_USER: process.env.DB_USER || "root",
  DB_PASSWORD: process.env.DB_PASSWORD || "",
  DB_HOST: process.env.DB_HOST || "127.0.0.1",
  DB_DIALECT: process.env.DB_DIALECT || "mysql",
};

export default config;