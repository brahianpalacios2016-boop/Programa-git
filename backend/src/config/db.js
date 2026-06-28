// Configuración de conexión a MySQL
const mysql = require("mysql2");

// Creamos la conexión
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // Cambia si tienes contraseña
  database: "restaurante_bar"
});

// Verificar conexión
db.connect(err => {
  if (err) {
    console.error("❌ Error de conexión:", err);
    return;
  }
  console.log("✅ Conectado a MySQL");
});

module.exports = db;