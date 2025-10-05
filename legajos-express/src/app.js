import express from "express";
import cors from "cors";

const app = express();

//Middlewares globales
app.use(cors());
app.use(express.json());

//rutas de prueba
app.get("/", (req, res) => {
    res.json({ message: "API Legajos funcinando "});
});

export default app;