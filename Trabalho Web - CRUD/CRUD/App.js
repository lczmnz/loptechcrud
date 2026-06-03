import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Produtos from "./Produtos";
import Carrinho from "./Carrinho";
import Contato from "./Contato";

function App() {
  return (
    <Router>
      <nav style={{ background: "grey", padding: "10px" }}>
        <Link to="/" style={{ margin: "10px", color: "white" }}>Home</Link>
        <Link to="/produtos" style={{ margin: "10px", color: "white" }}>Produtos</Link>
        <Link to="/carrinho" style={{ margin: "10px", color: "white" }}>Carrinho</Link>
        <Link to="/contato" style={{ margin: "10px", color: "white" }}>Fale Conosco</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/carrinho" element={<Carrinho />} />
        <Route path="/contato" element={<Contato />} />
      </Routes>
    </Router>
  );
}

export default App;
