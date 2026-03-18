// filter.js
// OBJETIVO: selecionar alguns itens e gerar um NOVO array (tamanho pode mudar)

const numeros = [1, 2, 3, 4, 5, 10, 13, 20, 21, 30, 33];
const pessoas = [
  { nome: "Ana", idade: 18, cidade: "Sorocaba" },
  { nome: "Bruno", idade: 16, cidade: "Campinas" },
  { nome: "Carla", idade: 22, cidade: "Sorocaba" },
  { nome: "Diego", idade: 19, cidade: "São Paulo" },
  {nome:"Nagano", idade: 15, cidade:"Santos"},
];

// Exemplo 1: pares
const pares = numeros.filter((n) => n % 2 === 0);
console.log("pares:", pares);
const impares = numeros.filter((n)=> n%2 === 1)
console.log("impares:", impares)

// Exemplo 2: maiores de idade
const maiores = pessoas.filter((p) => p.idade >= 18);
console.log("maiores:", maiores);
const menor = pessoas.filter((p)=> p.idade < 18);
console.log("menores:", menor);

// Exemplo 3: cidade específica
const sorocaba = pessoas.filter((p) => p.cidade === "Sorocaba");
console.log("sorocaba:", sorocaba);
const Santos = pessoas.filter((p)=> p.cidade.toLowerCase() === "Santos");
console.log("Santos:", Santos);

/* ===========================
   EXERCÍCIOS
   =========================== */

// 1) Filtre apenas os números maiores que 15.
// const maioresQue15 = numeros.filter( ... );
const maioresQue15 = numeros.filter((numero) => numero >15);
console.log(maioresQue15)

//1.2) Filtre apenas os menores que 15
const menoresque15 = numeros.filter((numero) => numero < 15);
console.log(menoresque15)

const igualA13 = numeros.filter((numero) => numero == 13);
console.log(igualA13)

const MaiorQue18 = pessoas.filter((pessoas) =>  pessoas.idade >=18);
console.log(MaiorQue18)
// 2) Filtre apenas números que sejam múltiplos de 3.
// const mult3 = numeros.filter( ... );

const Mult3 = numeros.filter((numeros)=> numeros % 3 ===0 )
console.log(Mult3)

console.log ("3" == 3) //valor
console.log("3" === 3)//tipo e valor

// 3) Filtre pessoas menores de idade.
// const menores = pessoas.filter( ... );

const FiltrarMenores = pessoas.filter((pessoas) => pessoas.idade < 18);
console.log(FiltrarMenores)

//3.1 Filtre pessoas entre 20 e 25 anos

const FiltreEntre = pessoas.filter((pessoas) => pessoas.idade >=20 && pessoas.idade <=25)
console.log(FiltreEntre)

// 4) Dado:
const produtos = [
  { nome: "Mouse", preco: 80, emEstoque: true },
  { nome: "Teclado", preco: 150, emEstoque: false },
  { nome: "Monitor", preco: 900, emEstoque: true },
];
// Filtre produtos em estoque E com preço <= 200.

const filtreProduto = produtos.filter((produtos) => produtos.preco <=200  )
console.log(filtreProduto)
// const caro = produtos.filter( ... );
const caro = produtos.filter((produtos) => produtos.preco >=500)
console.log(caro)
// 5) Filtre pessoas cujo nome começa com "A".
// Dica: p.nome.startsWith("A")

const InicialA = pessoas.filter ((pessoas)=> pessoas.nome.startsWith("A"))
console.log(InicialA)