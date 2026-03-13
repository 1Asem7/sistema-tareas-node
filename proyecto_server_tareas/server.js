
/*
require() es una función de Node.js que permite importar módulos.

Aquí importamos la librería Express, la cual se utiliza para crear
servidores web de forma sencilla en JavaScript.
*/
const express = require("express");


/*
app es un objeto que representa nuestro servidor web.
Con este objeto podemos crear rutas, configurar el servidor
y manejar solicitudes HTTP.
*/
const app = express();


/*
Puerto donde el servidor escuchará las conexiones.
Se pidió específicamente usar el puerto 8080.
*/
const PORT = 8080;


/* ------------------------------------------------------------
BASE DE DATOS TEMPORAL
------------------------------------------------------------ */

/*
Estas variables funcionan como almacenamiento temporal
de las tareas dentro del servidor.

Son arreglos (arrays) de JavaScript.
*/

let tareas = [];
let realizadas = [];


/* ------------------------------------------------------------
MIDDLEWARES
------------------------------------------------------------ */

/*
express.json()

Middleware que permite recibir datos en formato JSON
desde las peticiones del cliente.
*/

app.use(express.json());


/*
express.urlencoded()

Permite recibir datos enviados desde formularios HTML.
*/
app.use(express.urlencoded({ extended: true }));


/*
express.static()

Permite servir archivos estáticos como:

HTML
CSS
JavaScript

La carpeta public contendrá estos archivos.
*/
app.use(express.static("public"));


/* ------------------------------------------------------------
RUTA PRINCIPAL
------------------------------------------------------------ */

/*
Método GET

Los métodos HTTP permiten realizar operaciones en un servidor.

GET → obtener información

Cuando un usuario entra a:

http://IP:8080

el servidor envía el archivo index.html.
*/

app.get("/", (req, res) => {

    res.sendFile(__dirname + "/views/index.html");

});


/* ------------------------------------------------------------
OBTENER TODAS LAS TAREAS
------------------------------------------------------------ */

/*
Esta ruta devuelve todas las tareas del sistema.

Se usa para actualizar la lista en la interfaz.
*/

app.get("/tareas", (req, res) => {

    res.json({

        tareas,
        realizadas

    });

});


/* ------------------------------------------------------------
AGREGAR TAREA
------------------------------------------------------------ */

/*
Método POST

POST se utiliza para enviar datos al servidor.
*/

app.post("/agregar", (req, res) => {

    const tarea = req.body.tarea;

    /*
    Validación:
    verificar que la caja no esté vacía
    */

    if (!tarea || tarea.trim() === "") {

        return res.json({

            error: "La caja de texto está vacía"

        });

    }

    /*
    Validación:
    evitar tareas duplicadas
    */

    if (tareas.includes(tarea)) {

        return res.json({

            error: "La tarea ya existe"

        });

    }

    /*
    Método push()

    push es un método de los arreglos que agrega
    un elemento al final del arreglo.
    */

    tareas.push(tarea);

    res.json({ tareas });

});


/* ------------------------------------------------------------
ELIMINAR TAREAS PENDIENTES
------------------------------------------------------------ */

app.post("/eliminar", (req, res) => {

    const eliminar = req.body.tareas || [];

    /*
    Método filter()

    filter crea un nuevo arreglo filtrando elementos.

    En este caso se eliminan las tareas seleccionadas.
    */

    tareas = tareas.filter(t => !eliminar.includes(t));

    res.json({ tareas });

});


/* ------------------------------------------------------------
MARCAR TAREAS COMO REALIZADAS
------------------------------------------------------------ */

app.post("/realizar", (req, res) => {

    const hechas = req.body.tareas || [];

    /*
    forEach()

    Método que recorre cada elemento de un arreglo.
    */

    hechas.forEach(t => {

        if (!realizadas.includes(t)) {

            realizadas.push(t);

        }

    });

    tareas = tareas.filter(t => !hechas.includes(t));

    res.json({

        tareas,
        realizadas

    });

});


/* ------------------------------------------------------------
ELIMINAR TAREAS REALIZADAS
------------------------------------------------------------ */

app.post("/eliminarRealizadas", (req, res) => {

    const eliminar = req.body.tareas || [];

    realizadas = realizadas.filter(t => !eliminar.includes(t));

    res.json({

        realizadas

    });

});


/* ------------------------------------------------------------
INICIAR SERVIDOR
------------------------------------------------------------ */

/*
app.listen()

Este método inicia el servidor web.

Parámetros:

1️⃣ puerto
2️⃣ dirección IP
3️⃣ función callback
*/

/*
0.0.0.0 significa que el servidor aceptará conexiones
desde cualquier dirección IP dentro de la red.

Esto permite que otras computadoras del laboratorio
puedan conectarse.
*/

app.listen(PORT, "0.0.0.0", () => {

    console.log("=================================");
    console.log("Servidor iniciado correctamente");
    console.log("Puerto: " + PORT);
    console.log("=================================");

    console.log("Acceso local:");
    console.log("http://localhost:8080");

    console.log("Acceso desde otras computadoras:");
    console.log("http://TU_IP:8080");

});
