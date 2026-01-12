import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart } from "lucide-react";

export function Cart({ carrinho, total, removerItem }) {

  return (
   <AnimatePresence>
      {carrinho.length > 0 && (
        <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-4 right-4 bg-white dark:bg-zinc-800 text-black dark:text-white w-72 rounded-2xl shadow-lg p-3"
>

    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center gap-2 font-semibold">
      <ShoppingCart size={18} />
      Carrinho ({carrinho.length})
  </div>
</div>


      <div className="max-h-48 overflow-y-auto space-y-2">
        {carrinho.map((item, index) => (
      <div
        key={index}
        className="flex items-center justify-between text-sm bg-zinc-100 dark:bg-zinc-700 rounded-xl px-2 py-1"
>
      <span>{item.nome}</span>
      <div className="flex items-center gap-2">
      <span>R$ {item.preco}</span>
    <button
      onClick={() => removerItem(index)}
      className="text-red-500 hover:text-red-700 cursor-pointer"
>
    🗑️
      </button>
    </div>
  </div>
))}
</div>


    <div className="mt-2 font-bold text-right">Total: R$ {total}</div>
      </motion.div>
)}
      </AnimatePresence>
  );
}