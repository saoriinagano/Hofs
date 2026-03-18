// find.js
// OBJETIVO: encontrar UM item (primeiro que bater) ou undefined

const pessoas = [
  { id: 1, nome: "Ana", idade: 18 },
  { id: 2, nome: "Bruno", idade: 16 },
  { id: 3, nome: "Carla", idade: 22 },
];

// Exemplo 1: primeira pessoa maior de idade
const primeiraMaior = pessoas.find((p) => p.idade >= 18);
// console.log("primeiraMaior:", primeiraMaior);
const primeiraMenor = pessoas.find((p) => p.idade < 18);

// Exemplo 2: buscar por id
const idProcurado = 3;
const encontrada = pessoas.find((p) => p.id === idProcurado);
// console.log("encontrada:", encontrada);
// Buscar Id atraves de outra forma
const UmEncontrada = pessoas.findLast((p) => p.id === 1);

// Exemplo 3: quando não encontra
const naoExiste = pessoas.find((p) => p.id === 999);
// console.log("naoExiste:", naoExiste); // undefined

/* ===========================
   EXERCÍCIOS
   =========================== */

// 1) Encontre a pessoa com nome "Bruno".
const bruno = pessoas.find((pessoas) => pessoas.nome === "BRUNO")
console.log(bruno);

// 2) Dado:
const numeros = [5, 8, 11, 14, 7, 20];
// Encontre o primeiro número múltiplo de 7.
const Mult7 = numeros.find ((numeros)=> numeros % 7 === 0)
console.log(Mult7);


// 3) Dado:
const pedidos = [
  { codigo: "A10", total: 50 },
  { codigo: "B12", total: 120 },
  { codigo: "C99", total: 30 },
];
// Encontre o pedido com total > 100.
const Pedido = pedidos.find((pedidos)=> pedidos.total > 100)
console.log(Pedido || "Nenhum pedido caro encontrado");

// 4) Se não encontrar, mostre uma mensagem padrão.
// Dica: use || para fallback
// console.log(pedidoCaro || "Nenhum pedido caro encontrado");