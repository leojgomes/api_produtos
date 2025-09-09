const express = require("express");
const router = express.Router();
const {
  getProdutos,
  createOneProdutos,
  updateOneProdutos,
  deleteOneProdutos,
} = require("../controllers/produtosController");

/**
 * @swagger
 * /api/produtos:
 *  get:
 *    summary: Retorna a lista de todos os produtos
 *    responses:
 *      '200':
 *        description: Uma lista de produtos.
 *        content:
 *          application/json:
 *            schema:
 *              type: array
 *              items:
 *                type: object
 *                properties:
 *                  id:
 *                    type: integer
 *                    description: O ID do produto.
 *                    example: 1
 *                  nome:
 *                    type: string
 *                    description: O nome do produto.
 *                    example: Camiseta
 *                  preco:
 *                    type: number
 *                    format: float
 *                    description: O preço do produto.
 *                    example: 29.99
 *                  estoque:
 *                    type: integer
 *                    description: A quantidade em estoque do produto.
 *                    example: 100
 *                  categoria_id:
 *                    type: integer
 *                    description: O ID da categoria do produto.
 *                    example: 1
 *      '500':
 *        description: Erro interno do servidor.
 */

router.get("/", getProdutos);

/**
 * @swagger
 * /api/produtos:
 *  post:
 *    summary: Cria um novo produto
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            required:
 *              - nome
 *              - preco
 *              - estoque
 *              - categoria_id
 *            properties:
 *              nome:
 *                type: string
 *                description: O nome do produto.
 *                example: Camiseta
 *              preco:
 *                type: number
 *                format: float
 *                description: O preço do produto.
 *                example: 29.99
 *              estoque:
 *                type: integer
 *                description: A quantidade em estoque do produto.
 *                example: 100
 *              categoria_id:
 *                type: integer
 *                description: O ID da categoria do produto.
 *                example: 1
 *    responses:
 *      '201':
 *        description: Produto criado com sucesso.
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                id:
 *                  type: integer
 *                  description: O ID do produto criado.
 *                  example: 1
 *                nome:
 *                  type: string
 *                  description: O nome do produto.
 *                  example: Camiseta
 *                preco:
 *                  type: number
 *                  format: float
 *                  description: O preço do produto.
 *                  example: 29.99
 *                estoque:
 *                  type: integer
 *                  description: A quantidade em estoque do produto.
 *                  example: 100
 *                categoria_id:
 *                  type: integer
 *                  description: O ID da categoria do produto.
 *                  example: 1
 *      '500':
 *        description: Erro interno do servidor.
 */
router.post("/", createOneProdutos);

/**
 * @swagger
 * /api/produtos/{id}:
 *  put:
 *    summary: Atualiza um produto existente
 *    parameters:
 *      - in: path
 *        name: id
 *        schema:
 *          type: integer
 *        required: true
 *        description: O ID do produto a ser atualizado.
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            properties:
 *              nome:
 *                type: string
 *                description: O novo nome do produto.
 *                example: Camiseta Atualizada
 *              preco:
 *                type: number
 *                format: float
 *                description: O novo preço do produto.
 *                example: 35.50
 *              estoque:
 *                type: integer
 *                description: A nova quantidade em estoque do produto.
 *                example: 120
 *              categoria_id:
 *                type: integer
 *                description: O novo ID da categoria do produto.
 *                example: 2
 *    responses:
 *      '200':
 *        description: Produto atualizado com sucesso.
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                id:
 *                  type: integer
 *                  description: O ID do produto atualizado.
 *                  example: 1
 *                nome:
 *                  type: string
 *                  description: O nome do produto.
 *                  example: Camiseta Atualizada
 *                preco:
 *                  type: number
 *                  format: float
 *                  description: O preço do produto.
 *                  example: 35.50
 *                estoque:
 *                  type: integer
 *                  description: A quantidade em estoque do produto.
 *                  example: 120
 *                categoria_id:
 *                  type: integer
 *                  description: O ID da categoria do produto.
 *                  example: 2
 *      '404':
 *        description: Produto não encontrado.
 *      '500':
 *        description: Erro interno do servidor.
 */
router.put("/:id", updateOneProdutos);

/**
 * @swagger
 * /api/produtos/{id}:
 *  delete:
 *    summary: Deleta um produto existente
 *    parameters:
 *      - in: path
 *        name: id
 *        schema:
 *          type: integer
 *        required: true
 *        description: O ID do produto a ser deletado.
 *    responses:
 *      '200':
 *        description: Produto excluído com sucesso.
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                message:
 *                  type: string
 *                  example: Produto excluído com sucesso
 *      '404':
 *        description: Produto não encontrado.
 *      '500':
 *        description: Erro interno do servidor.
 */
router.delete("/:id", deleteOneProdutos);

module.exports = router;
