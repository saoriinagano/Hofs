// 50Hofs 

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 18, 20, 25, 30, 33, 40, 50];

const numerosMistos = [-10, -5, -2, -1, 0, 1, 2, 3, 5, 8, 10, 12, 15, 20, 30, 45, 60, 75, 100, 120];

const temperaturasCelsius = [-5, 0, 5, 10, 15, 20, 25, 30, 35, 40];

const nomes = [
  "Ana",
  "Bruno",
  "Carlos",
  "Amanda",
  "Julia",
  "João",
  "Marina",
  "Pedro",
  "Beatriz",
  "Mateus",
  "Paula",
  "Lucas",
  "Aline",
  "Marcos",
  "Jéssica"
];

const nomesMinusculos = [
  "ana",
  "bruno",
  "carla",
  "daniel",
  "eduarda",
  "felipe",
  "gabriela",
  "henrique",
  "isabela",
  "joana"
];

const palavras = [
  "sol",
  "mar",
  "céu",
  "casa",
  "mesa",
  "livro",
  "janela",
  "porta",
  "computador",
  "cadeira",
  "muro",
  "bola",
  "rio",
  "montanha",
  "flor"
];

const textos = [
  "Olá",
  "",
  "JavaScript",
  "HOFs",
  "",
  "map",
  "filter",
  "",
  "find",
  "reduce"
];


// =========================================
// DATASETS DE OBJETOS
// =========================================

const pessoas = [
  { id: 1, nome: "Ana", idade: 17, cidade: "Sorocaba", ativo: true },
  { id: 2, nome: "Bruno", idade: 18, cidade: "Itu", ativo: true },
  { id: 3, nome: "Carla", idade: 21, cidade: "Tatuí", ativo: false },
  { id: 4, nome: "Daniel", idade: 15, cidade: "Votorantim", ativo: true },
  { id: 5, nome: "Eduarda", idade: 30, cidade: "Sorocaba", ativo: true },
  { id: 6, nome: "Felipe", idade: 16, cidade: "Piedade", ativo: false },
  { id: 7, nome: "Gabriela", idade: 25, cidade: "Campinas", ativo: true },
  { id: 8, nome: "Henrique", idade: 40, cidade: "São Paulo", ativo: true },
  { id: 9, nome: "Isabela", idade: 19, cidade: "Sorocaba", ativo: false },
  { id: 10, nome: "João", idade: 14, cidade: "Boituva", ativo: true },
  { id: 11, nome: "Julia", idade: 22, cidade: "Itapetininga", ativo: true },
  { id: 12, nome: "Kaio", idade: 18, cidade: "Sorocaba", ativo: false }
];

const alunos = [
  { id: 1, nome: "Lia", nota: 8, turma: "A", ativo: true },
  { id: 2, nome: "Rafa", nota: 5, turma: "A", ativo: true },
  { id: 3, nome: "Bia", nota: 7, turma: "B", ativo: true },
  { id: 4, nome: "Caio", nota: 4, turma: "B", ativo: false },
  { id: 5, nome: "Carlos", nota: 6, turma: "A", ativo: true },
  { id: 6, nome: "Amanda", nota: 9, turma: "C", ativo: true },
  { id: 7, nome: "Pedro", nota: 3, turma: "C", ativo: false },
  { id: 8, nome: "Marina", nota: 10, turma: "A", ativo: true },
  { id: 9, nome: "João", nota: 6, turma: "B", ativo: true },
  { id: 10, nome: "Aline", nota: 2, turma: "C", ativo: false },
  { id: 11, nome: "Julia", nota: 8, turma: "A", ativo: true },
  { id: 12, nome: "Lucas", nota: 7, turma: "B", ativo: true }
];

const produtos = [
  { id: 1, nome: "Caneta", preco: 3, estoque: true, categoria: "Papelaria" },
  { id: 2, nome: "Caderno", preco: 15, estoque: true, categoria: "Papelaria" },
  { id: 3, nome: "Borracha", preco: 2, estoque: true, categoria: "Papelaria" },
  { id: 4, nome: "Lápis", preco: 2, estoque: false, categoria: "Papelaria" },
  { id: 5, nome: "Mochila", preco: 120, estoque: true, categoria: "Acessórios" },
  { id: 6, nome: "Estojo", preco: 25, estoque: false, categoria: "Acessórios" },
  { id: 7, nome: "Teclado", preco: 120, estoque: true, categoria: "Informática" },
  { id: 8, nome: "Mouse", preco: 50, estoque: true, categoria: "Informática" },
  { id: 9, nome: "Monitor", preco: 900, estoque: false, categoria: "Informática" },
  { id: 10, nome: "Notebook", preco: 3500, estoque: true, categoria: "Informática" },
  { id: 11, nome: "Garrafa", preco: 35, estoque: true, categoria: "Utilidades" },
  { id: 12, nome: "Agenda", preco: 20, estoque: true, categoria: "Papelaria" }
];

const filmes = [
  { id: 1, titulo: "Matrix", ano: 1999, genero: "Ficção", disponivel: true },
  { id: 2, titulo: "Avatar", ano: 2009, genero: "Aventura", disponivel: true },
  { id: 3, titulo: "Interestelar", ano: 2014, genero: "Ficção", disponivel: false },
  { id: 4, titulo: "Duna", ano: 2021, genero: "Ficção", disponivel: true },
  { id: 5, titulo: "Toy Story", ano: 1995, genero: "Animação", disponivel: true },
  { id: 6, titulo: "Vingadores", ano: 2012, genero: "Ação", disponivel: false },
  { id: 7, titulo: "Shrek", ano: 2001, genero: "Animação", disponivel: true },
  { id: 8, titulo: "Batman Begins", ano: 2005, genero: "Ação", disponivel: true },
  { id: 9, titulo: "Filme A", ano: 2020, genero: "Drama", disponivel: true },
  { id: 10, titulo: "Filme B", ano: 2021, genero: "Drama", disponivel: true },
  { id: 11, titulo: "Filme C", ano: 2023, genero: "Drama", disponivel: true },
  { id: 12, titulo: "Jurassic Park", ano: 1993, genero: "Aventura", disponivel: false }
];

const usuarios = [
  { id: 1, nome: "Aline", ativo: false, admin: false },
  { id: 2, nome: "Bruno", ativo: false, admin: false },
  { id: 3, nome: "César", ativo: true, admin: false },
  { id: 4, nome: "Duda", ativo: true, admin: false },
  { id: 5, nome: "Paula", ativo: true, admin: true },
  { id: 6, nome: "Lucas", ativo: false, admin: false },
  { id: 7, nome: "Marcos", ativo: true, admin: false },
  { id: 8, nome: "Bianca", ativo: true, admin: false },
  { id: 9, nome: "João", ativo: false, admin: false },
  { id: 10, nome: "Fernanda", ativo: true, admin: true }
];

// Exercicio 1: dobrar números
const dobro = numeros.map((n)=> n*2);
console.log("Dobro:", dobro);

//Exercicio 2: triplo
const triplo = numeros.map((n)=> n*3);
console.log("triplo:", triplo);

//Exercicio 3: Nomes em maiuscula 
const nomeMaiuscula = nomesMinusculos.map((nm)=> nm.toUpperCase());
console.log("Nome em maiuscula:", nomeMaiuscula);

//Exercicio 4: Adicionar ponto de exlamação
const exclamacao = palavras.map((p)=> `${p}!`);
console.log("Ponto de exclamação ao final da palavra:", exclamacao);

//Exercicio 5: Elevado ao quadrado
const quadrado = numeros.map((n)=> n*n);
console.log("Numero ao quadrado:", quadrado);

//Exercicio 6: Extrair primeiro caractere 
const primerioCaractere = nomes.map((nm)=> nm[0]);
console.log("Primeria letra:", primerioCaractere);

//Exercicio 7:Converter Celsius para Fahrenheit
const CelsiusParaFahrenheit = temperaturasCelsius.map((temp)=> temp * 9/5 + 32);
console.log("Coversão de Celsius para Fahrenheit: ", CelsiusParaFahrenheit);

//Exercicio 8: Criar frases com nomes
const saudacao = nomes.map((nome)=> `Olá, ${nome}!`);
console.log("Frase:", saudacao);

//Exercicio 9: Extrair idades
const Idade = pessoas.map((p)=> `${p.idade} anos`);
console.log("Idade:", Idade);

//Exercicio 10: Extrair nomes de produtos
const NomesProduto = produtos.map((pt)=> pt.nome);
console.log("Nome dos Produtos:", NomesProduto);

//Exercicio 11: Filtrar números pares
const pares = numeros.filter((n)=> n%2 === 0);
console.log("Pares:", pares);

//Exercicio 12: Filtrar números ímpares — Retorne apenas números que não são divisíveis por 2.
const impares = numeros.filter((n)=> n % 2 === 1);
console.log("Impares:", impares);

//Exercicio 13: Filtrar números maiores que 10 — Retorne apenas valores maiores que 10.
const MaiorQue10 = numeros.filter((n)=> n >= 10);
console.log("Números maior que 10:", MaiorQue10);

// Exercicio 14: Filtrar palavras curtas — Retorne palavras com até 4 letras.
const PalavrasAte4 = palavras.filter((p)=> p.length <= 4);
console.log("Palavras com ate quatro letras:", PalavrasAte4);

//Exercicio 15: Filtrar nomes que começam com A — Retorne apenas nomes iniciados com "A".
const InicialA = pessoas.filter ((pessoas)=> pessoas.nome.startsWith("A"));
console.log("Nomes que começam com A:", InicialA);

//Exercicio 16: Filtrar produtos baratos — Retorne produtos com preço menor que 10.
const produtoBarato = produtos.filter((pt)=> pt.preco < 10);
console.log("Produtos abaixo de 10 reais:", produtoBarato);


//Exercicio 17: Filtrar alunos aprovados — Retorne alunos com nota maior ou igual a 7.
const AlunosAprovados = alunos.filter((a)=> a.nota >=7);
console.log("Alunos Aprovados: ", AlunosAprovados);

//Exercicio 18: Filtrar pessoas maiores de idade — Retorne pessoas com idade maior ou igual a 18.
const MaioresIdade = pessoas.filter((p)=> p.idade >=18);
console.log("Maiores de idade:", MaioresIdade);

//Exercicio 19: Filtrar números positivos — Retorne números maiores que zero.
const numerosPositivos = numeros.filter((n)=> n>0);
console.log("Numeros Positivos:", numerosPositivos);

//Exercicio 20: Filtrar strings vazias — Remova strings vazias de um array de textos.
const StringVazio = textos.filter((t)=> t !== "");
console.log("Texto limpo:",StringVazio );

//Exercicio 21: Encontrar primeiro número maior que 10.
const primeiroMaior10 = numeros.find((n)=> n > 10);
console.log("Primeiro maior que 10:",primeiroMaior10 );

//Exercicio 22: Encontrar primeiro número par.
const primeiroPar = numeros.find((n)=> n % 2 === 0);
console.log("Primeiro número par:", primeiroPar );

//Exercicio 23: Encontrar primeira palavra com mais de 5 letras.
const PrimeiraPalvara5 = palavras.find((p)=> p.length > 5);
console.log("Primeira palavra com 5 letras:",PrimeiraPalvara5 )

//Exercicio 24: Encontrar aluno chamado "Carlos".
const alunoEncontrado = alunos.find(aluno => aluno.nome === "Carlos");
console.log(alunoEncontrado);

//Exercicio 25: Encontrar produto com preço igual a 50.
const produtoCinquenta = produtos.find(item => item.preco === 50);
console.log(produtoCinquenta);