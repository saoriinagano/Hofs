const numeros = [1, 2, 3, 4, 5, 10, 13, 20, 21, 30, 33];

const pessoas = [
  { id: 1, nome: "Ana", idade: 18, cidade: "Sorocaba" },
  { id: 2, nome: "Bruno", idade: 16, cidade: "Campinas" },
  { id: 3, nome: "Carla", idade: 22, cidade: "Sorocaba" },
  { id: 4, nome: "Diego", idade: 19, cidade: "São Paulo" },
  { id: 5, nome: "Zoe", idade: 24, cidade: "Campinas" },
  { id: 6, nome: "Amanda", idade: 30, cidade: "Sorocaba" },
];

const alunos = [
  { id: 1, nome: "Ana", nota: 7.5 },
  { id: 2, nome: "Bruno", nota: 4.2 },
  { id: 3, nome: "Carla", nota: 6.0 },
  { id: 4, nome: "Diego", nota: 8.9 },
  { id: 5, nome: "Zoe", nota: 5.8 },
];

const produtos = [
  { id: 1, nome: "Mouse", preco: 79.9, desconto: 10, categoria: "Tech", estoque: 12 },
  { id: 2, nome: "Teclado", preco: 199.9, desconto: 5, categoria: "Tech", estoque: 4 },
  { id: 3, nome: "Cadeira", preco: 899.9, desconto: 15, categoria: "Casa", estoque: 2 },
  { id: 4, nome: "Caderno", preco: 19.9, desconto: 0, categoria: "Papelaria", estoque: 30 },
  { id: 5, nome: "Caneta", preco: 4.5, desconto: 0, categoria: "Papelaria", estoque: 1 },
  { id: 6, nome: "Café", preco: 14.9, desconto: 20, categoria: "Food", estoque: 8 },
];

const tarefas = [
  { id: 1, titulo: "Estudar HOFs", atrasada: false },
  { id: 2, titulo: "Fazer exercício 8", atrasada: true },
  { id: 3, titulo: "Refatorar componente", atrasada: true },
  { id: 4, titulo: "Enviar no Classroom", atrasada: false },
];

const vendas = [
  { id: 1, valor: 120, cancelada: false },
  { id: 2, valor: 80, cancelada: true },
  { id: 3, valor: 55, cancelada: false },
  { id: 4, valor: 200, cancelada: false },
  { id: 5, valor: 30, cancelada: true },
];

// Map pega um array  original e transforma
const dobro = numeros.map( numero => numero*2)
console.log(numeros)
console.log(dobro)

const triplo = numeros.map( numero => numero*3)
console.log(numeros)
console.log(triplo)

const quadruplo = numeros.map(numero => numero*4)
console.log(numeros)
console.log(quadruplo)

const quintuplo = numeros.map(numero => numero*5)
console.log(numeros)
console.log(quintuplo)

const nomesPessoas = pessoas.map(pessoa => pessoa.nome)
console.log(nomesPessoas)

const cidadesPessoas = pessoas.map(pessoa => pessoa.cidade)
console.log(cidadesPessoas)

const idadesAnoQueVem = pessoas.map(pessoa => pessoa.idade + 1);
console.log(idadesAnoQueVem)

const idadesOnzeAnos = pessoas.map(pessoa => pessoa.idade + 11);
console.log(idadesOnzeAnos)

const listaProdutos = produtos.map(produto => `O ${produto.nome} da categoris ${produto.categoria} custa no valor de  R$${produto.preco.toFixed(2)}`)
console.log(listaProdutos)

const NomeIdadePessoasOnze = pessoas.map(pessoas => `${pessoas.nome} terá no ano que vem ${pessoas.idade+1}`)
console.log(NomeIdadePessoasOnze)

const NomeIdadePessoas = pessoas.map(pessoas => `${pessoas.nome} terá no ano que vem ${pessoas.idade+11}`)
console.log(NomeIdadePessoas)

const precosComDesconto = produtos.map(produto => {
    const valor = produto.preco * (produto.desconto /100)
    const final = produto.preco - valor;
    return `${produto.nome}: R$${final.toFixed(2)}`
})
console.log(precosComDesconto);

const PrecoProduto = produtos.map(produtos => {
    const ValorD = produtos.preco * (produtos.desconto / 100)
    const final = produtos.preco - ValorD
    return `O preço do produto original ${produtos.nome} é R$${produtos.preco} mas com desconto fica ${produtos.desconto}% fica ${final.toFixed(2)}`
 })
console.log(PrecoProduto)

const perfilPessoas = pessoas.map(pessoas => {
    let status = (pessoas.idade > 18) ? "Maior de Idade" : "Menor de Idade";
    return `${pessoas.nome} (${pessoas.idade} - ${pessoas.cidade} |  ${status})`
})

console.log(perfilPessoas);


const Aluno = alunos.map(alunos => {
    let status = (alunos.nota > 7) ? "Aprovado" : (alunos.nota <6 && nota > 5)?"Recuperação" : "Reprovado";
    return `${alunos.nome} com a nota ${alunos.nota} está ${status}`
})
console.log(Aluno)