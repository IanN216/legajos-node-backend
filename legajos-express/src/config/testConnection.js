// src/config/testConnection.js
import sequelize from "./database.js";

async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log("✅ Conexión establecida con MySQL correctamente.");
  } catch (error) {
    console.error("❌ Error al conectar con la base de datos:", error);
  }
}

testConnection();
