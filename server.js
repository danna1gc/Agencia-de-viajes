const { getConnection } = require("./Modelo/db");
getConnection(); 

const express = require("express");
const app = express();
const routes = require("./Controlador/routes"); 


app.use(express.json());
app.use(express.static("Vista"));
app.use("/", routes);


app.listen(3000, () => {
    console.log("Servidor en puerto 3000");
});