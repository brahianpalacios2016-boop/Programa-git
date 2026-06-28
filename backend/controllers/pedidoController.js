const db = require("../config/db");

// CREAR PEDIDO
exports.crearPedido = (req, res) => {
  const { mesa_id } = req.body;

  db.query(
    "INSERT INTO pedidos (mesa_id) VALUES (?)",
    [mesa_id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ id: result.insertId });
    }
  );
};

// LISTAR PEDIDOS
exports.listarPedidos = (req, res) => {
  db.query("SELECT * FROM pedidos", (err, data) => {
    if (err) return res.status(500).send(err);
    res.json(data);
  });
};