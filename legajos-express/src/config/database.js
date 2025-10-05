// src/config/database.js
import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,     // nombre de la base
  process.env.DB_USER,     // usuario
  process.env.DB_PASS,     // contraseña
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql",
    logging: false, // opcional: quitar logs de SQL en consola
  }
);

export default sequelize;
