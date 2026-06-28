const db = require("../config/db");

/**
 * Crear un pedido
 */
exports.crearPedido = (req, res) => {
  const { mesa_id } = req.body;

  // Validación básica (buena práctica)
  if (!mesa_id) {
    return res.status(400).json({ error: "Mesa es obligatoria" });
  }

  const query = "INSERT INTO pedidos (mesa_id) VALUES (?)";

  db.query(query, [mesa_id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Error al crear pedido" });
    }

    res.json({
      mensaje: "✅ Pedido creado",
      pedido_id: result.insertId
    });
  });
};

/**
 * Listar pedidos
 */
exports.listarPedidos = (req, res) => {
  const query = "SELECT * FROM pedidos";

  db.query(query, (err, resultados) => {
    if (err) {
      return res.status(500).json({ error: "Error al listar pedidos" });
    }

    res.json(resultados);
  });
};