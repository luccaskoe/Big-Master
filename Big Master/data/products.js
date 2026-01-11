import lanche1 from "../src/components/img/humguer-vip.png";
import lanche2 from "../src/components/img/cachorro-quente.png";
import lanche3 from "../src/components/img/humguer-pao-frances.png";
import lanche4 from "../src/components/img/lanche-bauru.png";
import lanche5 from "../src/components/img/x-salada.png";
import porcao1 from "../src/components/img/porcao-batata-frita.jpg";
import porcao2 from "../src/components/img/porcao-camarao-frito-empanado.jpg";
import porcao3 from "../src/components/img/porcao-cebola-frita.jpg";
import porcao4 from "../src/components/img/porcao-nuguest-frango.jpg";
import porcao5 from "../src/components/img/porcao-peixe- cambucu.jpg";
import porcao6 from "../src/components/img/porcao-peixe-lambari.jpg";
import porcao7 from "../src/components/img/porcao-peixe-tilapia.jpg";
import bebida1 from "../src/components/img/lata-sprait-220ml.jpg";
import bebida2 from "../src/components/img/lata-pepsi-330ml.jpg";
import bebida3 from "../src/components/img/lata-coca-zero-220ml.jpg";
import bebida4 from "../src/components/img/lata-coca-cola-220ml.jpg";
import bebida5 from "../src/components/img/energetico-redbu-220ml.jpg";
import bebida6 from "../src/components/img/energetico-moster-500ml.jpg";
import bebida7 from "../src/components/img/cerveja-heineken-330ml.jpg";
import bebida8 from "../src/components/img/cerveja-corona-330ml.jpg";
import bebida9 from "../src/components/img/cerveja-budiaser-330ml.jpg";

export const produtos = [
  {
    id: 1,
    nome: "X-Burger Vip",
    descricao: "Pão, 2 carnes, queijo, presunto, queijo cheddar, bancon, milho, ovo, cebola roxa, alface e tomate",
    preco: 26.00,
    categoria: "Lanches",
    imagem: lanche1,
  },
  {
    id: 2,
    nome: "Cachorro Quente",
    descricao: "Pão, queijo, salcicha, batata palha, milho, ervilha e bacon",
    preco: 22.00,
    categoria: "Lanches",
    imagem: lanche2,
  },
 {
    id: 3,
    nome: "Burger Especial da Casa",
    descricao: "Burger feito no pão françês, 2 carnes, queijo, presunto, queijo cheeder, milho, ovo, calabresa, bancon, alface, tomate, ervilha, batata palha, cebola roxa e azeitona",
    preco: 45.0,
    categoria: "Lanches",
    imagem: lanche3,
  },
  {
    id: 4,
    nome: "Burger Bauru",
    descricao: "2 carnes, queijo, presunto, salcinha, milho, ovo, calabresa, alface, tomate, ervilha, batata palha",
    preco: 25.0,
    categoria: "Lanches",
    imagem: lanche4,
  },
  {
    id: 5,
    nome: "Burger X-Salada",
    descricao: "1 carne, queijo, presunto, milho, ervilha, ovo, alface, tomate, batata palha e cebola",
    preco: 20.0,
    categoria: "Lanches",
    imagem: lanche5,
  },
  {
    id: 6,
    nome: "Porções de Batatas fritas", 
    descricao: "Porções de Batata frita de 150UNID",
    preco: 30.0,
    categoria: "Porções",
    imagem: porcao1,
  },
    {
    id: 7,
    nome: "Porções de Camarões fritos",
    descricao: "Porções de Camarões Fritos ao molho e empanados 150UNID",
    preco: 90.0,
    categoria: "Porções",
    imagem: porcao2,
  },
  {
    id: 8,
    nome: "Porções de Cebolas fritas",
    descricao: "Porções de Cebolas Fritas ao molho e empanados 150UNID",
    preco: 35.0,
    categoria: "Porções",
    imagem: porcao3,
  },
   {
    id: 9,
    nome: "Porções de Nuggets de frango",
    descricao: "Porções de Nuggets de frango fritos ao molho 150UNID",
    preco: 37.0,
    categoria: "Porções",
    imagem: porcao4,
  },
  {
    id: 10,
    nome: "Porções de Peixe Tambacu",
    descricao: "Porções de Peixe Tambacu fritos e empanados ao molho 50UNID",
    preco: 45.0,
    categoria: "Porções",
    imagem: porcao5,
  },
   {
    id: 11,
    nome: "Porções de Peixes Lambari",
    descricao: "Porções de Peixes Lambari fritos e empanados ao molho 50UNID",
    preco: 44.0,
    categoria: "Porções",
    imagem: porcao6,
  },
   {
    id: 12,
    nome: "Porções de Peixes Tilápia",
    descricao: "Porções de Peixes Tilápia fritos e empanados ao molho 50UNID",
    preco: 50.0,
    categoria: "Porções",
    imagem: porcao7,
  },
   {
    id: 13,
    nome: "Lata de Sprite ",
    descricao: "Lata de Refrigerante Sprite 220ml",
    preco: 3.0,
    categoria: "Bebidas",
    imagem: bebida1,
  },
   {
    id: 14,
    nome: "Lata de Pepsi ",
    descricao: "Lata de Refrigerante Pepsi 330ml",
    preco: 3.50,
    categoria: "Bebidas",
    imagem: bebida2,
  },
   {
    id: 15,
    nome: "Lata de Coca Zero",
    descricao: "Lata de Refrigerante Coca Cola Zero 220ml",
    preco: 4.50,
    categoria: "Bebidas",
    imagem: bebida3,
  },
   {
    id: 16,
    nome: "Lata de Coca-Cola ",
    descricao: "Lata de Refrigerante Coca-Cola 220ml",
    preco: 4.0,
    categoria: "Bebidas",
    imagem: bebida4,
  },
   {
    id: 17,
    nome: "Lata de Energético Red Bull",
    descricao: "Lata de Energético Red Bull 250ml",
    preco: 9.0,
    categoria: "Bebidas",
    imagem: bebida5,
  },
  {
    id: 18,
    nome: "Lata de Energético Monster",
    descricao: "Lata de Energético Monster 473ml",
    preco: 10.0,
    categoria: "Bebidas",
    imagem: bebida6,
  },
   {
    id: 19,
    nome: "Cerveja Heineken",
    descricao: "Cerveja Heineken 330ml",
    preco: 9.0,
    categoria: "Bebidas",
    imagem: bebida7,
  },
  {
    id: 20,
    nome: "Cerveja Corona",
    descricao: "Cerveja Corona 330ml",
    preco: 8.0,
    categoria: "Bebidas",
    imagem: bebida8,
  },
  {
    id: 21,
    nome: "Cerveja Budweiser",
    descricao: "Cerveja Budweiser 330ml",
    preco: 7.0,
    categoria: "Bebidas",
    imagem: bebida9,
  },
];