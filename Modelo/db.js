const sql = require("mssql");

const config = {
    user: "sa",
    password: "1234",
    server: "localhost",
    database: "agencia de viajes",
    port: 1433,
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

let pool; 

async function getConnection() {
    try {

        if (!pool) {
            pool = await sql.connect(config);
            console.log("✅ Conectado a SQL Server");
        }
        return pool;

    } catch (err) {
        console.error("❌ ERROR DE CONEXIÓN:", err);
        throw err;
    }
}

module.exports = { sql, getConnection };