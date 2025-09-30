// Código Base:
const usuarios = [
    {
        nome: "Carlos",
        idade: 28,
        email: "carlos@exemplo.com",
        cidade: "São Paulo",
        interesses: ["Música", "Tecnologia", "Fotografia"]
    },
    {
        nome: "Beatriz",
        idade: 22,
        email: "beatriz@exemplo.com",
        cidade: "Rio de Janeiro",
        interesses: ["Viagens", "Leitura", "Cinema"]
    }
];

// desafio 1 extrair e imprimir o nome e a cidade do primeiro usuário da lista.
const { nome, cidade } = usuarios[0]

console.log(`Nome do usuário: ${nome}\n Cidade: ${cidade}`);
console.log('-----------------------------------------------------');

// desafio 2 criar novo array e adicionar um novo usuário "Ana"
const usuariosDoNorte = [...usuarios,
{ nome: "Ana", idade: 18, email: "anakart@gmail.com", cidade: "Manaus", interesses: ["jogos", "musicas", "desenhos"] }
];

console.log(usuariosDoNorte);
console.log('-----------------------------------------------------');

// desafio 3 criar um novo objeto com spread operator para atualizar email.
const beatrizAtualizada = { ...usuarios[1], email: "bia.dev@exemplo.com"}

console.log(beatrizAtualizada);
console.log('-----------------------------------------------------');

// função `mostrarInteresses(usuario)` usando destructuring no parâmetro para extrair `nome` e `interesses`.
const mostrarInteresse = ({nome, interesses}) => {
    console.log(`${nome} tem interesse em ${interesses}`);
    
}

usuariosDoNorte.forEach((usuario)=>{
    mostrarInteresse(usuario)
    console.log('-----------------------------------------------------');
})