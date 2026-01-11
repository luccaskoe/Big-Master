import { useState, useMemo } from "react";
import { Header } from "./components/Header";
import { Catalog } from "./components/Catalog";
import { Cart } from "./components/Cart";
import { Checkout } from "./components/Checkout";
import { produtos } from "../data/products.js";
import "./App.css";

function App() {
  const [categoria, setCategoria] = useState("Todos");
  const [carrinho, setCarrinho] = useState([]);
  const [dark, setDark] = useState(true);
  const [tipoPedido, setTipoPedido] = useState("Entrega");
  const [rua, setRua] = useState("");
  const [bairro, setBairro] = useState("");
  const [numero, setNumero] = useState("");
  const [complemento, setComplemento] = useState("");
  const [mesa, setMesa] = useState("");
  const [pagamento, setPagamento] = useState("Pix");

  const agora = new Date();
  const minutosDesdeMeiaNoite = agora.getHours() * 60 + agora.getMinutes();;

   const aberto =
    minutosDesdeMeiaNoite >= 420 && minutosDesdeMeiaNoite <= 1350;
    
  const produtosFiltrados = useMemo(() => {
    if (categoria === "Todos") return produtos;
    return produtos.filter((p) => p.categoria === categoria);
  }, [categoria]);

  const total = carrinho.reduce((acc, item) => acc + item.preco, 0);

  function addCarrinho(prod) {
    setCarrinho([...carrinho, prod]);
  }

  function removerItem(index) {
setCarrinho(carrinho.filter((_, i) => i !== index));
}

  function finalizarPedido() {
    const itens = carrinho
      .map((i) => `- ${i.nome} R$${i.preco}`)
      .join("%0A");

        const enderecoCompleto = `Rua: ${rua}, N°: ${numero}, Bairro: ${bairro}${
      complemento ? `, Comp: ${complemento}` : ""
    }`;

    const texto = `Pedido:%0A${itens}%0A%0ATotal: R$${total}%0ATipo: ${tipoPedido}%0A${
      tipoPedido === "Entrega" ? `Endereço: ${enderecoCompleto}` : `Mesa: ${mesa}`
    }%0APagamento: ${pagamento}%0AHorário: ${new Date().toLocaleTimeString()}`;

    window.open(`https://wa.me/556596961459?text=${texto}`, "_blank");
  }

  return (
    <div className={`${dark ? "dark" : ""}`}>
      <div className="min-h-screen">
        <div className="max-w-xl mx-auto p-4">
          <Header aberto={aberto} dark={dark} setDark={setDark} />
           <div className="flex mb-4 gap-1 cursor-pointer">
            {["Todos", "Lanches", "Porções", "Bebidas"].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoria(cat)}
                className={`py-2 px-4 rounded-full text-lg ${
                  categoria === cat
                    ? "bg-yellow-500 text-black"
                    : "bg-zinc-600 dark:bg-zinc-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
           <Catalog produtos={produtosFiltrados} addCarrinho={addCarrinho} />
          <Cart carrinho={carrinho} removerItem={removerItem} total={total} />
        </div>
        {carrinho.length > 0 && (

           <Checkout
            tipoPedido={tipoPedido}
            setTipoPedido={setTipoPedido}
            rua={rua}
            setRua={setRua}
            bairro={bairro}
            setBairro={setBairro}
            numero={numero}
            setNumero={setNumero}
            complemento={complemento}
            setComplemento={setComplemento}
            mesa={mesa}
            setMesa={setMesa}
            pagamento={pagamento}
            setPagamento={setPagamento}
            finalizarPedido={finalizarPedido}
            total={total}
          />
        )}
      </div>
    </div>
  );
}

export default App;