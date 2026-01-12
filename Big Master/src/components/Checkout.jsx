export function Checkout({

   tipoPedido,
  setTipoPedido,
  rua,
  setRua,
  bairro,
  setBairro,
  numero,
  setNumero,
  complemento,
  setComplemento,
  mesa,
  setMesa,
  pagamento,
  setPagamento,
  finalizarPedido,
  total,

}) {
  
  return (
    <div className="p-4 border-t border-zinc-300 dark:border-zinc-700">
      <h2 className="font-bold mb-2">Finalizar Pedido</h2>
      <div className="flex gap-2 mb-2">
        {["Entrega", "Local"].map((t) => (
          <button
            key={t}
            onClick={() => setTipoPedido(t)}
            className={`flex-1 py-2 rounded-xl ${
              tipoPedido === t
                ? "bg-yellow-500 text-black"
                : "bg-zinc-600 dark:bg-zinc-700"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      {tipoPedido === "Entrega" ? (
         <div className="grid grid-cols-2 gap-3">
          <h2 className="font-bold mb-2">Coloque seu Endereço:</h2> 
          <input
            placeholder="Rua"
            value={rua}
            onChange={(e) => setRua(e.target.value)}
            className="w-full p-2 rounded-xl bg-zinc-700 dark:bg-zinc-700 col-span-2"
          />
          <input
            placeholder="Bairro"
            value={bairro}
            onChange={(e) => setBairro(e.target.value)}
            className="w-full p-2 rounded-xl bg-zinc-700 dark:bg-zinc-700"
          />
          <input
            placeholder="N°"
            value={numero}
            onChange={(e) => setNumero(e.target.value)}
            className="w-full p-2 rounded-xl bg-zinc-700 dark:bg-zinc-700"
          />
          <input
            placeholder="Complemento (opcional)"
            value={complemento}
            onChange={(e) => setComplemento(e.target.value)}
            className="w-full p-2 rounded-xl bg-zinc-700 dark:bg-zinc-700 col-span-2"
          />
          </div>
          ) : (

        <input
          placeholder="Número da Mesa"
          value={mesa}
          onChange={(e) => setMesa(e.target.value)}
          className="w-full mb-2 p-2 rounded-xl bg-zinc-700 dark:bg-zinc-700"
        />

      )}

      <select
        value={pagamento}
        onChange={(e) => setPagamento(e.target.value)}
        className="w-full mb-4 p-3 rounded-xl bg-zinc-700 dark:bg-zinc-700 col-span-3"
      >
        <option>Pix</option>
        <option>Dinheiro</option>
        <option>Cartão</option>
      </select>
      <button
        onClick={finalizarPedido}
        className="w-full bg-green-600 text-white py-3 rounded-2xl font-bold"
      >
        Enviar Pedido via WhatsApp (R$ {total})
      </button>
    </div>
    
  );
}