import dotenv from "dotenv";
dotenv.config();
//---------------------
import express from "express";
import cors from "cors";
import { leerColores, crearColor, actualizarColor, borrarColor } from "./db.js";

const servidor = express();

servidor.use(cors());

servidor.use(express.json());

//servidor.use(express.static("./front"));

//get /colores
servidor.get("/colores", async (peticion,respuesta) => {

    try{
        let colores = await leerColores();
        respuesta.json(colores);

    }catch(e){
        respuesta.status(500);
        respuesta.json({ error : "Error en el servidor" });
    }
});

//POST / nuevo
servidor.post("/nuevo", async (peticion, respuesta) => {
    try{
        let id = await crearColor(peticion.body);
        respuesta.json({id});

    }catch(e){
        respuesta.status(500);
        respuesta.json({ error : "Error en el servidor" });
    }
});

servidor.delete("/borrar/:id", async (peticion,respuesta,siguiente) => {
    try{
        let cant = await borrarColor(peticion.params.id);
        
        if(cant){
            return respuesta.sendStatus(204);
        }
        siguiente();

    }catch(e){
        respuesta.status(500);
        respuesta.json({ error : "Error en el servidor" });
    }
});

servidor.patch("/actualizar/:id", async (peticion,respuesta,siguiente) => {
    try{
        let {existe,cambio} = await actualizarColor(peticion.params.id,peticion.body);
        
        if(cambio){
            return respuesta.sendStatus(204);
        }
        if(existe){
            return respuesta.json({ info : "no se actualizó el recurso" });
        }
        siguiente();

    }catch(e){
        respuesta.status(500);
        respuesta.json({ error : "Error en el servidor" });
    }
});


servidor.use((error,peticion,respuesta,siguiente) => {
    respuesta.status(400); //bad request
    respuesta.json({ error : "error en la petición" });
});

servidor.use((error, peticion, respuesta, siguiente) => {
    respuesta.status(500).json({ error: "error en el servidor" });
});


servidor.listen(process.env.PORT);