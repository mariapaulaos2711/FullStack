//Importar o Express para criar as rotas da API 
const express = require('express');

//Criar um roteador separado para os endpoints de produto
const router = express.Router()

//Importar o controller que executara cada operacao

//Associa cada metodo HTTP a sua funcao no controller 
const ProdutoController = require ('../controllers/ProdutoController');

//Associa cada metodo HTTP a sua fucao no controller
//GET, GET, POST, PUT, DELETE
router.get('/', ProdutoController.listar);
router.get('/:id',ProdutoController.buscarPorId);
router.post('/', ProdutoController.criar);
router.put('/:id', ProdutoController.atualizar);
router.delete('/:id', ProdutoController.excluir);

//Exportar as rotas para serem utilizadas pelo servidor principal
module.exports = router;