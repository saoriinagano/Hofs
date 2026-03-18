// reduce.js
// OBJETIVO: "reduzir" o array a UM valor (número, string, objeto, array...)
// Assinatura: array.reduce((acum, item) => novoAcum, valorInicial)

const numeros = [1, 2, 3, 4, 5];

// Exemplo 1: soma
const soma = numeros.reduce((acumulador, ValorAtual) => acumulador + ValorAtual, 0);
console.log("soma:", soma);

// Exemplo 2: maior valor
const maior = numeros.reduce((acumulador, n) => (n > acumulador ? n : acumulador), numeros[0]);
console.log("maior:", maior);

// Exemplo 3: agrupar (contar ocorrências)
const letras = ["A", "B", "A", "C", "B", "A"];
const contagem = letras.reduce((acum, letra) => {
  acum[letra] = (acum[letra] || 0) + 1;
  return acum;
}, {});
console.log("contagem:", contagem);

/* ===========================
   EXERCÍCIOS
   =========================== */

// 1) Calcule o produto (multiplicação) de todos os numeros.
const produto = numeros.reduce((acc, ValorAtual)=> ValorAtual * acc, 1);
console.log("Multiplicação:", produto);

// 2) Dado:
const compras = [
  { nome: "Arroz", preco: 25.9, qtd: 2 },
  { nome: "Feijão", preco: 9.5, qtd: 3 },
  { nome: "Carne", preco: 45, qtd: 1 },
];
// Calcule totalGeral = soma de (preco * qtd)
const totalGeral = compras.reduce((acc,item)=> acc + item.preco * item.qtd, 0);
console.log("TotlGeral:", totalGeral);
// 3) Crie uma string "1-2-3-4-5" usando reduce.
const texto = numeros.reduce((acc, ValorAtual, index)=> {
  return index == 0? String(ValorAtual) : `${acc}-${ValorAtual}`
}, "");
console.log("index:",texto );

// 4) Transforme em um objeto por nome:
// { Arroz: {preco:..., qtd:...}, ... }
const porNome = compras.reduce((acc, item) =>{
  acc[item.nome] = {preco: item.preco , item: item.qtd};
return acc;
},{});
console.log(porNome);