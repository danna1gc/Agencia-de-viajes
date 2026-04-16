const express = require("express");
const router = express.Router();
const { getConnection } = require("../Modelo/db");
const sql = require("mssql");


// CLIENTES

router.get("/clientes", async (req, res) => {
    try {
        const pool = await getConnection();

        const result = await pool.request()
            .query("SELECT * FROM clientes");

        res.json(result.recordset);

    } catch (error) {
        console.log(error);
        res.status(500).send("error");
    }
});


router.post("/clientes", async (req, res) => {
    try {
        const { nombre, destino, telefono, id_vuelos } = req.body;

        const pool = await getConnection();

        await pool.request()
            .input("nombre", nombre)
            .input("destino", destino)
            .input("telefono", telefono)
            .input("id_vuelos", id_vuelos)
            .query(`
                INSERT INTO clientes 
                (nombre, destino, telefono, id_vuelos)
                VALUES (@nombre, @destino, @telefono, @id_vuelos)
            `);

        res.send("ok");

    } catch (error) {
        console.log(error);
        res.status(500).send("error");
    }
});


router.delete("/clientes/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        const pool = await getConnection();

        await pool.request()
            .input("id", id)
            .query("DELETE FROM vuelos WHERE id_clientes = @id");

        await pool.request()
            .input("id", id)
            .query("DELETE FROM clientes WHERE id_clientes = @id");

        res.send("ok");

    } catch (error) {
        console.log(error);
        res.status(500).send("error");
    }
});

router.put("/clientes/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const { nombre, destino, telefono, id_vuelos } = req.body;

        const pool = await getConnection();

        await pool.request()
            .input("id", id)
            .input("nombre", nombre)
            .input("destino", destino)
            .input("telefono", telefono)
            .input("id_vuelos", id_vuelos)
            .query(`
                UPDATE clientes SET
                nombre = @nombre,
                destino = @destino,
                telefono = @telefono,
                id_vuelos = @id_vuelos
                WHERE id_clientes = @id
            `);

        res.send("ok");

    } catch (error) {
        console.log(error);
        res.status(500).send("error");
    }
});


// VUELOS

router.get("/vuelos", async (req, res) => {
    try {
        const pool = await getConnection();

        const result = await pool.request().query(`
            SELECT 
            v.id_vuelos,
            v.id_clientes,
            v.id_empleados,
            v.id_rutas,
            v.duracion,
            v.fecha,
            CONVERT(VARCHAR(8), v.hora, 108) AS hora,
            ISNULL(c.nombre, 'Sin cliente') AS cliente,
            ISNULL(e.nombre, 'Sin empleado') AS empleado,
            ISNULL(r.origen + ' - ' + r.destino, 'Sin ruta') AS ruta
            FROM vuelos v
            LEFT JOIN clientes c ON v.id_clientes = c.id_clientes
            LEFT JOIN empleados e ON v.id_empleados = e.id_empleados
            LEFT JOIN rutas r ON v.id_rutas = r.id_rutas
        `);

        res.json(result.recordset);

    } catch (error) {
        console.log(error);
        res.status(500).send("error");
    }
});

router.post("/vuelos", async (req, res) => {
    try {
        const { id_clientes, id_empleados, id_rutas, duracion, fecha, hora } = req.body;

        const pool = await getConnection();

        await pool.request()
            .input("id_clientes", id_clientes)
            .input("id_empleados", id_empleados)
            .input("id_rutas", id_rutas)
            .input("duracion", duracion)
            .input("fecha", fecha)
            .input("hora", hora)
            .query(`
                INSERT INTO vuelos 
                (id_clientes, id_empleados, id_rutas, duracion, fecha, hora)
                VALUES (@id_clientes, @id_empleados, @id_rutas, @duracion, @fecha, @hora)
            `);

        res.send("ok");

    } catch (error) {
        console.log(error);
        res.status(500).send("error");
    }
});


router.put("/vuelos/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { id_clientes, id_empleados, id_rutas, duracion, fecha, hora } = req.body;

        const pool = await getConnection();

        await pool.request()
            .input("id", id)
            .input("id_clientes", id_clientes)
            .input("id_empleados", id_empleados)
            .input("id_rutas", id_rutas)
            .input("duracion", duracion)
            .input("fecha", fecha)
            .input("hora", hora)
            .query(`
                UPDATE vuelos SET
                id_clientes = @id_clientes,
                id_empleados = @id_empleados,
                id_rutas = @id_rutas,
                duracion = @duracion,
                fecha = @fecha,
                hora = @hora
                WHERE id_vuelos = @id
            `);

        res.send("ok");

    } catch (error) {
        console.log(error);
        res.status(500).send("error");
    }
});

router.delete("/vuelos/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        const pool = await getConnection();

        await pool.request()
            .input("id", id)
            .query("DELETE FROM vuelos WHERE id_vuelos = @id");

        res.send("ok");

    } catch (error) {
        console.log(error);
        res.status(500).send("error");
    }
});

// RUTAS

router.get("/rutas", async (req, res) => {
    try {
        const pool = await getConnection();

        const result = await pool.request()
            .query("SELECT * FROM rutas");

        res.json(result.recordset);

    } catch (error) {
        console.log(error);
        res.status(500).send("error");
    }
});

router.post("/rutas", async (req, res) => {
    try {
        const { origen, destino, duracion } = req.body;

        const pool = await getConnection();

        await pool.request()
            .input("origen", origen)
            .input("destino", destino)
            .input("duracion", duracion)
            .query(`
                INSERT INTO rutas (origen, destino, duracion)
                VALUES (@origen, @destino, @duracion)
            `);

        res.send("ok");

    } catch (error) {
        console.log(error);
        res.status(500).send("error");
    }
});

router.put("/rutas/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { origen, destino, duracion } = req.body;

        const pool = await getConnection();

        await pool.request()
            .input("id", id)
            .input("origen", origen)
            .input("destino", destino)
            .input("duracion", duracion)
            .query(`
                UPDATE rutas SET
                origen = @origen,
                destino = @destino,
                duracion = @duracion
                WHERE id_rutas = @id
            `);

        res.send("ok");

    } catch (error) {
        console.log(error);
        res.status(500).send("error");
    }
});


router.delete("/rutas/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const pool = await getConnection();

        await pool.request()
            .input("id", id)
            .query("DELETE FROM vuelos WHERE id_rutas = @id");

        await pool.request()
            .input("id", id)
            .query("DELETE FROM rutas WHERE id_rutas = @id");

        res.send("ok");

    } catch (error) {
        console.log(error);
        res.status(500).send("error");
    }
});




// EMPLEADOS
router.get("/empleados", async (req, res) => {
    try {
        const pool = await getConnection();

        const result = await pool.request()
            .query("SELECT * FROM empleados");

        res.json(result.recordset);

    } catch (error) {
        console.log(error);
        res.status(500).send("error");
    }
});

router.post("/empleados", async (req, res) => {
    try {
        const { nombre, cargo, telefono, disponibilidad } = req.body;

        const pool = await getConnection();

        await pool.request()
            .input("nombre", nombre)
            .input("cargo", cargo)
            .input("telefono", telefono)
            .input("disponibilidad", disponibilidad)
            .query(`
                INSERT INTO empleados (nombre, cargo, telefono, disponibilidad)
                VALUES (@nombre, @cargo, @telefono, @disponibilidad)
            `);

        res.send("ok");

    } catch (error) {
        console.log(error);
        res.status(500).send("error");
    }
});

module.exports = router;

router.put("/empleados/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { nombre, cargo, telefono, disponibilidad } = req.body;

        const pool = await getConnection();

        await pool.request()
            .input("id", id)
            .input("nombre", nombre)
            .input("cargo", cargo)
            .input("telefono", telefono)
            .input("disponibilidad", disponibilidad)
            .query(`
                UPDATE empleados SET
                nombre = @nombre,
                cargo = @cargo,
                telefono = @telefono,
                disponibilidad = @disponibilidad
                WHERE id_empleados = @id
            `);

        res.send("ok");

    } catch (error) {
        console.log(error);
        res.status(500).send("error");
    }
});


router.delete("/empleados/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const pool = await getConnection();

        await pool.request()
            .input("id", id)
            .query("DELETE FROM vuelos WHERE id_empleados = @id");

        await pool.request()
            .input("id", id)
            .query("DELETE FROM empleados WHERE id_empleados = @id");

        res.send("ok");

    } catch (error) {
        console.log(error);
        res.status(500).send("error");
    }
});