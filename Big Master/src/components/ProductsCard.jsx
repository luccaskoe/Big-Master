export function ProductsCard({ prod, addCarrinho }) {

  return (

    <div className="border-b-2 border-zinc-300 dark:border-zinc-700 pb-2 flex justify-between items-center">
      <div className="flex items-center gap-4">
        <img src={prod.imagem} alt={prod.nome} className="w-20 h-20 rounded-md" />
        <div>
          <p className="font-bold">{prod.nome}</p>
          <p className="text-sm text-zinc-500">{prod.descricao}</p>
          <p className="font-bold mt-1">R$ {prod.preco}</p>
        </div>
      </div>

      <button
        onClick={() => addCarrinho(prod)}
        className="bg-yellow-500 h-10 w-10 rounded-xl font-bold text-lg cursor-pointer"
      >
        +
      </button>
    </div>

  );
}