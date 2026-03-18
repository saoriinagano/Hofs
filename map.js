// map.js
// OBJETIVO: transformar elementos e gerar um NOVO array (mesmo tamanho)

const numeros = [1, 2, 3, 4, 5];
const pessoas = [
  { nome: "Ana", idade: 18, cidade: "Sorocaba", hobbie: "dormir" },
  { nome: "Bruno", idade: 16, cidade: "Itu",  hobbie:"Assistir série"},
  { nome: "Carla", idade: 22, cidade:"Capela do Alto", hobbie: "Cozinhar" },
  {nome: "Camila", idade:17, cidade:"Porto Feliz", hobbie: "Ler"},
  {nome: "Milena", idade:14, cidade:"Tatui", hobbie:"Estudar"},
  {nome: "Ivone", idade:78, cidade:"Jundiai", hobbie:"Pintar Unha"},
];

// Exemplo 1: dobrar números
const dobrados = numeros.map((n) => n * 2);
// console.log("dobrados:", dobrados);

const triplo = numeros.map((n)=> n*3);
// console.log("triplo:", triplo);

const quadruplo = numeros.map((numero)=> numero*4);
// console.log("quadruplos:", quadruplo);

// Exemplo 2: criar textos
const frases = pessoas.map((p) => `${p.nome} tem ${p.idade} anos`);
// console.log("frases:", frases);

const fraseComCidade = pessoas.map((pessoa)=> `${pessoa.nome} tem ${pessoa.idade} anos e mora em ${pessoa.cidade}.`)
// console.log(fraseComCidade)

const fraseComHobbie = pessoas.map((pessoa)=> `${pessoa.nome}tem ${pessoa.idade} anos e mora ${pessoa.cidade}, alem de adorar ${pessoa.hobbie}`)

// Exemplo 3: criar um novo array de objetos (sem mexer no original)
const pessoasComStatus = pessoas.map((p) => ({
  ...p,
  status: p.idade >= 18 ? "Maior" : "Menor",
}));

const pessoaSorocabana = pessoas.map((pessoas)=> ({
  ...pessoas,
  Sorocabano: pessoas.cidade === "Sorocaba" ? "Sim" : "Não "
}));
console.log(pessoaSorocabana)
// console.log("pessoasComStatus:", pessoasComStatus);

/* ===========================
   EXERCÍCIOS (faça abaixo)
   =========================== */

// 1) Crie um array "aoQuadrado" com os numeros ao quadrado.
// const aoQuadrado = numeros.map( ... );
const aoQuadrado = numeros.map((numeros)=> numeros**2);
console.log(aoQuadrado)

const aoCubo = numeros.map((numeros)=> numeros**3);
console.log(aoCubo)
// 2) A partir de "pessoas", crie "nomes" contendo só os nomes.
// const nomes = pessoas.map( ... );
const nomes = pessoas.map((pessoas)=> pessoas.nome);
console.log(nomes);
// 3) Crie "pessoasId" com objetos: { id: 1, nome: "Ana" } ...
// Dica: use o índice do map (segundo parâmetro).
const pessoasId = pessoas.map((pessoa, index) => ({id: index = 1, nome: pessoa.nome}));

// 4) Dado:
const precos = [10, 25.5, 100, 7.9];
// Crie "precosFormatados" como strings: "R$ 10.00" etc.
const precosFormatados = precos.map((valor)=> `R$ ${valor.toFixed(2)}` );
// 5) Dado:
const palavras = ["react", "node", "api"];
// Crie "caps" tudo em maiúsculo.
const caps = palavras.map( (w)=> w.toUpperCase());