import { Sequelize } from "sequelize";
import mysql2 from "mysql2/promise";
import config from "../config.js";

const sequelize = new Sequelize(config.DB_NAME, config.DB_USER, config.DB_PASSWORD, {
  host: config.DB_HOST,
  dialect: config.DB_DIALECT,
  storage: config.DB_DIALECT === "sqlite" ? process.env.DB_STORAGE || ":memory:" : undefined,
  logging: false,
});

export const initDatabase = async () => {

  if (config.DB_DIALECT === "mysql") {
    const connection = await mysql2.createConnection({
      host: config.DB_HOST,
      user: config.DB_USER,
      password: config.DB_PASSWORD,
    });
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${config.DB_NAME}\``);
    await connection.end();
  }

  await sequelize.authenticate();
  console.log("[DataBase] connected to MySQL");

  await sequelize.sync();
  console.log("[DataBase] blogapp schema is ready");
};

export { sequelize };