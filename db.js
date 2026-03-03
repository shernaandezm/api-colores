import dotenv from "dotenv";
dotenv.config();
//---------------------
import {MongoClient,ObjectId} from "mongodb";

const urlMongo = process.env.MONGO_URL;

function conectar(){
    return MongoClient.connect(urlMongo); 
}

export function leerColores(){
    return new Promise((ok,ko) => {
        let conexion = null;
        conectar()
        .then( objConexion => {
            conexion = objConexion;

            let coleccion = conexion.db("colores").collection("colores");

            return coleccion.find({}).toArray();
        })
        .then( colores => {
            ok(colores);
        })
        .catch(() => ko({ error : "error en bbdd" }))
        .finally(() => {
            if(conexion){
                conexion.close();
            }
        });
    });
}


//POST nuevo color

export function crearColor(objColor){
    return new Promise((ok,ko) => {
        let conexion = null;
        conectar()
        .then( objConexion => {
            conexion = objConexion;

            let coleccion = conexion.db("colores").collection("colores");

            return coleccion.insertOne(objColor);
            })
            .then( ({insertedId} ) => {
                ok(insertedId);
            })
            .catch(() => ko({ error : "error en bbdd" }))
            .finally(() => {
                if (conexion){
                    conexion.close();
                }
            });
    });   
}

// BORRAR color

export function borrarColor(id){
    return new Promise((ok,ko) => {
        let conexion = null;
        conectar()
        .then( objConexion => {
            conexion = objConexion;

            let coleccion = conexion.db("colores").collection("colores");

            return coleccion.deleteOne({_id : new ObjectId(id) });
            })
            .then( ({deletedCount} ) => {
                ok(deletedCount);
            })
            .catch(() => ko({ error : "error en bbdd" }))
            .finally(() => {
                if (conexion){
                    conexion.close();
                }
            });
    });   
}

//hacer pruebas aquí, para probar extraer ID a través de la consola con console.log

//PATCH actualizar color

export function actualizarColor(id,objCambios){
    return new Promise((ok,ko) => {
        let conexion = null;
        conectar()
        .then( objConexion => {
            conexion = objConexion;

            let coleccion = conexion.db("colores").collection("colores");

            return coleccion.updateOne({_id : new ObjectId(id) }, { $set : objCambios });
            })
            .then( ({modifiedCount,matchedCount}) => {
                ok({
                    existe : matchedCount,
                    cambio : modifiedCount
                });
            })
            .catch(() => ko({ error : "error en bbdd" }))
            .finally(() => {
                if (conexion){
                    conexion.close();
                }
            });
    });   
}

//pruebas
//leerColores()
//.then( x => console.log(x))
//.catch( x => console.log(x))