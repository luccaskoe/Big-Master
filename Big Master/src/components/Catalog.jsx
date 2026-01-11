import { ProductsCard } from "./ProductsCard";

export function Catalog({ produtos, addCarrinho }) {
  return (
    <div className="flex flex-col gap-4 cursor-pointer">
      {produtos.map((prod) => (
        <ProductsCard key={prod.nome} prod={prod} addCarrinho={addCarrinho} />
      ))}
    </div>
  );
}