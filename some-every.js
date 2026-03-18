// some-every.js
// OBJETIVO:
// some -> existe PELO MENOS UM que atende?
// every -> TODOS atendem?

const numeros = [2, 4, 6, 8, 10];
const misto = [2, 3, 4];

console.log("some > 7:", numeros.some((n) => n > 7));   // true
console.log("every par:", numeros.every((n) => n % 2 === 0)); // true
console.log("misto every par:", misto.every((n) => n % 2 === 0)); // false

const alunos = [
  { nome: "Ana", nota: 8 },
  { nome: "Bruno", nota: 4 },
  { nome: "Carla", nota: 7 },
];

const temReprovado = alunos.some((a) => a.nota < 5);
const todosAprovados = alunos.every((a) => a.nota >= 5);

console.log("temReprovado:", temReprovado);
console.log("todosAprovados:", todosAprovados);

/* ===========================
   EXERCÍCIOS
   =========================== */

// 1) Verifique se existe algum número negativo.
const existeNegativo = numeros.some((n)=> n <0)
const existeNegativoDuasEntradas =[...numeros, -1] .some((n)=> n <0)
console.log("Existe algum numeros negativo na const numero? :", existeNegativo);
console.log("Existe algum numeros negativo na const numero? :", existeNegativoDuasEntradas);

// 2) Verifique se todos os alunos têm nota >= 6.
const todosCom6 = alunos.every((a)=> a.nota >=6);
console.log("Todos alunos com nota maior: ", todosCom6);

// 3) Dado:
const tarefas = [
  { titulo: "Login", feito: true },
  { titulo: "API", feito: false },
  { titulo: "Layout", feito: true },
];
// a) Existe alguma tarefa pendente?
const existePendente = tarefas.some((tarefa)=> tarefa.feito === false);
console.log(existePendente);
// b) Todas estão feitas?
const todasFeitas = tarefas.every((t)=> t.feito === true);
