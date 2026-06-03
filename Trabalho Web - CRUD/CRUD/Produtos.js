import React, { useState } from "react";

function Produtos() {
  const [produtos, setProdutos] = useState([
    { id: 1, nome: "PC Gamer Intel i7", preco: 3200 },
    { id: 2, nome: "Galaxy Tab S10 Ultra", preco: 7128.99 },
    { id: 3, nome: "Apple iPad 256GB", preco: 5699.99 },
  ]);

  const [novoProdutos, setNovoProdutos] = useState({ nome: "", preco: "" });
  const [editando, setEditando] = useState(null);

  const adicionarProdutos = () => {
    if (!novoProdutos.nome || !novoProdutos.preco) return;
    setProdutos([
      ...produtos,
      { id: Date.now(), nome: novoProdutos.nome, preco: parseFloat(novoProdutos.preco) },
    ]);
    setNovoProdutos({ nome: "", preco: "" });
  };

  const excluirProdutos = (id) => {
    setProdutos(produtos.filter((p) => p.id !== id));
  };

  const salvarEdicao = (id) => {
    setProdutos(
      produtos.map((p) =>
        p.id === id ? { ...p, nome: novoProdutos.nome, preco: parseFloat(novoProdutos.preco) } : p
      )
    );
    setEditando(null);
    setNovoProdutos({ nome: "", preco: "" });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Produtos</h1>

      <h2>Cadastrar Produto</h2>
      <input
        type="text"
        placeholder="Nome"
        value={novoProdutos.nome}
        onChange={(e) => setNovoProdutos({ ...novoProdutos, nome: e.target.value })}
      />
      <input
        type="number"
        placeholder="Preço"
        value={novoProdutos.preco}
        onChange={(e) => setNovoProdutos({ ...novoProdutos, preco: e.target.value })}
      />
      <button onClick={adicionarProdutos}>Adicionar</button>

      <h2>Lista de Produtos</h2>
      <ul>
        {produtos.map((p) => (
          <li key={p.id}>
            {editando === p.id ? (
              <>
                <input
                  type="text"
                  placeholder="Nome"
                  value={novoProdutos.nome}
                  onChange={(e) => setNovoProdutos({ ...novoProdutos, nome: e.target.value })}
                />
                <input
                  type="number"
                  placeholder="Preço"
                  value={novoProdutos.preco}
                  onChange={(e) => setNovoProdutos({ ...novoProdutos, preco: e.target.value })}
                />
                <button onClick={() => salvarEdicao(p.id)}>Salvar</button>
                <button onClick={() => setEditando(null)}>Cancelar</button>
              </>
            ) : (
              <>
                <strong>{p.nome}</strong> - R${p.preco.toFixed(2)}
                <button onClick={() => { setEditando(p.id); setNovoProdutos(p); }}>Editar</button>
                <button onClick={() => excluirProdutos(p.id)}>Excluir</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Produtos;
