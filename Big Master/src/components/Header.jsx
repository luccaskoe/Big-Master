import { Sun, Moon } from "lucide-react";

export function Header({ aberto, dark, setDark }) {
  return (
    <div className="flex justify-between items-center mb-4">
      <div>
        <h1 className="font-black text-3xl">BIG MASTER</h1>
        <p
          className={`font-bold text-lg  ${
            aberto ? "text-green-500" : "text-red-500"
          }`}
        >
          {aberto ? "Aberto" : "Fechado"}
        </p>
      </div>
      <button onClick={() => setDark(!dark)}>
        {dark ? <Sun size={28} /> : <Moon size={28} />}
      </button>
    </div>
  );
}