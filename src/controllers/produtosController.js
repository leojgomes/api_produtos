const pool = require("../config/db");

const getProdutos = async (_, res) => {
  try {
    const produtos = await pool.query("SELECT * FROM tb_produtos");
    res.status(200).json(produtos.rows);
  } catch (err) {
    console.error("Erro ao buscar produtos", err);
  }
};

const createOneProdutos = async (req, res) => {
  const { nome, preco, estoque, categoria_id } = req.body;
  try {
    const produtos = await pool.query(
      "INSERT INTO tb_produtos (nome, preco, estoque, categoria_id) VALUES ($1, $2, $3, $4) RETURNING *",
      [nome, preco, estoque, categoria_id]
    );
    res.status(201).json(produtos.rows[0]);
  } catch (err) {
    console.error("Erro ao criar um produto:", err);
    res.status(500).json({ error: "Erro ao criar um produto" });
  }
};

const updateOneProdutos = async (req, res) => {
  const { id } = req.params; // pega o id do chamado da URL
  const { nome, preco, estoque, categoria_id } = req.body; //pega os dados atualizados do corpo da requisição

  try {
    const produto = await pool.query(
      "UPDATE tb_produtos SET nome = $1, preco = $2, estoque = $3, categoria_id = $4 WHERE id = $5 RETURNING *",
      [nome, preco, estoque, categoria_id, id]
    );

    if (produtos.rowCount === 0) {
      //significa que não há nenhum chamado com o ID fornecido.
      return res.status(404).json({ error: "produto não encontrado" }); //Caso o chamado não seja encontrado
    }
    res.status(200).json(produto.rows[0]); //Retorna o produto atualizado
  } catch (err) {
    console.error("Erro ao atualizar o produto:", err);
    res.status(500).json({ error: "Erro ao atualizar o produto" });
  }
};

const deleteOneProdutos = async (req, res) => {
  const { id } = req.params; // pega a id do da URL

  try {
    const produto = await pool.query(
      "DELETE FROM tb_produtos WHERE id = $1 RETURNING *",
      [id]
    );
    if (produto.rowCount === 0) {
      // significa que não há nenhum produto com o ID fornecido.
      return res.status(404).json({ error: "Protudo não encontrado" }); // Caso o produto não seja encontrado
    }

    res.status(200).json({ message: "Protudo excluido com sucesso" }); // Retorna a mensagem de sucesso
  } catch (err) {
    console.error("Erro ao excluir produto:", err);
    res.status(500).json({ error: "Erro ao excluir o produto" });
  }
};

module.exports = {
  getProdutos,
  createOneProdutos,
  updateOneProdutos,
  deleteOneProdutos,
};
