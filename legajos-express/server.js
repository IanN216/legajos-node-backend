// server.js
import dotenv from "dotenv";
import app from "./src/app.js";
import sequelize from "./src/config/database.js";
import Usuario from "./src/models/Usuario.js"; //el modelo usuario


dotenv.config();
//defiendo el puerto
const PORT = process.env.PORT || 4000;
//mensaje que aparece en la terminal si todo salio bien
app.listen(PORT, () => {
    console.log('Servidor corriendo en http://localhost:${PORT}');
});

sequelize.sync({ alter: true }) // alter actualiza sin borrar datos
  .then(() => console.log("📦 Modelos sincronizados con MySQL"))
  .catch(err => console.error("❌ Error en sync:", err));
