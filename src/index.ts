const título: string[] = [];
const autores: string[] = [];
const ano: number[] = [];
const páginas: number[] = [];
const lido: boolean[] = [];
const avaliações: number[] = []; // 0 = não lido, 1-5 = nota de avaliação
//Dados dos livros
título.push('O Hobbit', 'Clean Code', '1984', 'Dom Casmurro', 'O nome do vento');
autores.push('J.R.R. Tolkien', 'Robert C. Martin', 'George Orwell', 'Machado de Assis', 'Patrick Rothfuss');
ano.push(1937, 2008, 1949, 1899, 2007);
páginas.push(310, 464, 328, 256, 662);
lido.push(true, true, false, true, false);
avaliações.push(5, 4, 0, 5, 0);

//Função para exibir os livros
function exibirBiblioteca(): void {
    console.log('\n === Minha Biblioteca: === \n');
    título.forEach((título, i) => {
        const status = lido[i]
        ? `LIDO (${avaliações[i]}/5)`
        : 'PENDENTE';
        console.log(`${i+1}. ${título} (${ano[i]}) - ${autores[i]} - ${páginas[i]} pág. - ${status}`);
    });
    }
exibirBiblioteca();

//Função para adicionar livros
function adicionarLivro(títulos: string, autor: string, anopubli: number, qtdpáginas: number): void {
    if (anopubli <=0 || qtdpáginas <= 0) {
        console.log('Ano e páginas devem ser maiores que zero.');
        return;
    }
    título.push(títulos);
    autores.push(autor);
    ano.push(anopubli);
    páginas.push(qtdpáginas);
    lido.push(false);
    avaliações.push(0);
    console.log(`Livro "${títulos}" adicionado à biblioteca!`);
}
//adicionarLivro('Harry Potter', 'J.K. Rowling', 1997, 223);
//exibirBiblioteca();

//Função para remover livros
function removerLivro (índice: number): void {
    if (índice < 0 || índice >= título.length) {
        console.log('Índice ínvalido');
        return;
    }
const nome = título[índice];
título.splice(índice, 1);
autores.splice(índice, 1);
ano.splice(índice, 1);
páginas.splice(índice, 1);
lido.splice(índice, 1);
avaliações.splice(índice, 1);
console.log(`Livro "${nome}" removido da biblioteca!`);
}
//removerLivro(2); // remove o terceiro livro (índice começa em 0)
//exibirBiblioteca();



