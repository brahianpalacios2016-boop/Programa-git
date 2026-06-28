const express = require("express");
const router = express.Router();

// Importar controlador
const pedidoController = require("../controllers/pedidoController");

// Rutas
router.post("/", pedidoController.crearPedido);
router.get("/", pedidoController.listarPedidos);

module.exports = router;