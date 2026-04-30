const titulo: string[] = [];
const autores: string[] = [];
const ano: number[] = [];
const paginas: number[] = [];
const lido: boolean[] = [];
const avaliacoes: number[] = []; // 0 = não lido, 1-5 = nota de avaliação
//Dados dos livros
titulo.push('O Hobbit', 'Clean Code', '1984', 'Dom Casmurro', 'O nome do vento');
autores.push('J.R.R. Tolkien', 'Robert C. Martin', 'George Orwell', 'Machado de Assis', 'Patrick Rothfuss');
ano.push(1937, 2008, 1949, 1899, 2007);
paginas.push(310, 464, 328, 256, 662);
lido.push(true, true, false, true, false);
avaliacoes.push(5, 4, 0, 5, 0);

//Função para exibir os livros
function exibirBiblioteca(): void {
    console.log('\n === Minha Biblioteca: ===');
    titulo.forEach((titulo, i) => {
        const status = lido[i]
        ? `LIDO (${avaliacoes[i]}/5)`
        : 'PENDENTE';
        console.log(`${i+1}. ${titulo} (${ano[i]}) - ${autores[i]} - ${paginas[i]} pág. - ${status}`);
    });
    }
exibirBiblioteca();

//Função para adicionar livros
function adicionarLivro(titulos: string, autor: string, anopubli: number, qtdpaginas: number): void {
    if (anopubli <=0 || qtdpaginas <= 0) {
        console.log('Ano e páginas devem ser maiores que zero.');
        return;
    }
    titulo.push(titulos);
    autores.push(autor);
    ano.push(anopubli);
    paginas.push(qtdpaginas);
    lido.push(false);
    avaliacoes.push(0);
    console.log(`Livro "${titulos}" adicionado à biblioteca!`);
}
adicionarLivro('Harry Potter', 'J.K. Rowling', 1997, 223);
adicionarLivro('Eragon', 'Christopher Paolini', 2003, 500);
adicionarLivro('Eldest', 'Christopher Paolini', 2005, 600);
exibirBiblioteca();

//Função para remover livros
function removerLivro (indice: number): void {
    if (indice < 0 || indice >= titulo.length) {
        console.log('Índice inválido');
        return;
    }
const nome = titulo[indice];
titulo.splice(indice, 1);
autores.splice(indice, 1);
ano.splice(indice, 1);
paginas.splice(indice, 1);
lido.splice(indice, 1);
avaliacoes.splice(indice, 1);
console.log(`Livro "${nome}" removido da biblioteca!`);
}
removerLivro(2); // remove o terceiro livro, 1984 (índice começa em 0)
exibirBiblioteca();

//Função para buscar livro por título
function buscarPorTitulo(termo: string): number[] {
  const resultados: number[] = [];
  titulo.forEach((titulo, i) => {
    if (titulo.toLowerCase().includes(termo.toLowerCase())) {
      resultados.push(i);
    }
  });
  return resultados;
}

// Função para listar títulos dos livros de um autor
function listarPorAutor(autor: string): string[] {
  return titulo.filter((_, i) =>
    autores[i].toLowerCase().includes(autor.toLowerCase())
  );
}
console.log(buscarPorTitulo("harry potter"));    // [4]
console.log(listarPorAutor("christopher")); // ['Eragon', 'Eldest']

// Função para marcar livro como lido e avaliar
function marcarComoLido(indice: number, avaliacao: number): void {
    if (indice < 0 || indice >= titulo.length) {
        console.log('Índice inválido');
        return;
    }
    if (avaliacao < 1 || avaliacao > 5) {
        console.log('Avaliação deve ser entre 1 e 5');
        return;
    }
    lido[indice] = true;
    avaliacoes[indice] = avaliacao;
    console.log(`Livro "${titulo[indice]}" marcado como lido com avaliação ${avaliacao}/5!`);
}
marcarComoLido(5, 5); // marca "Eragon" como lido com avaliação 5
exibirBiblioteca();

// Função para listar livros lidos e pendentes
function listarLidos(): string[] {
  return titulo.filter((_, i) => lido[i] === true);
}

function listarPendentes(): string[] {
  return titulo.filter((_, i) => lido[i] === false);
}
//console.log("Livros lidos:", listarLidos());
console.log("Livros pendentes:", listarPendentes());

// Função total de livros
function totalLivros(): number {
  return titulo.length;
}
//console.log("Total de livros:", totalLivros());

// função total de livros lidos
function totalLidos(): number {
  return lido.filter(status => status === true).length;
}
//console.log("Total de livros lidos:", totalLidos());

// Função percentual de livros lidos
function percentualLidos(): number {
  const total = totalLivros();
  if (total === 0) return 0;
  return (totalLidos() / total) * 100;
}
//console.log("Percentual de livros lidos:", percentualLidos());

// função de média de avaliação dos livros lidos
function mediaAvaliacoes(): number {
  const avaliacoesLidos = avaliacoes.filter((_, i) => lido[i] === true);
  if (avaliacoesLidos.length === 0) return 0;
  const soma = avaliacoesLidos.reduce((acc, val) => acc + val, 0);
  return soma / avaliacoesLidos.length;
}
//console.log("Média de avaliações dos livros lidos:", mediaAvaliacoes());

// Função de maiores avaliações
function livrosMelhorAvaliados(): string[] {
  const resultado = avaliacoes.reduce(
    (acc, avaliacao, i) => {
      if (!lido[i]) return acc;

      if (avaliacao > acc.maior) {
        return {
          maior: avaliacao,
          titulos: [titulo[i]]
        };
      }

      if (avaliacao === acc.maior) {
        return {
          ...acc,
          titulos: [...acc.titulos, titulo[i]]
        };
      }

      return acc;
    },
    { maior: -Infinity, titulos: [] as string[] }
  );

  return resultado.titulos;
}
//console.log("Livros melhor avaliados:", livrosMelhorAvaliados());

// Função para contar total de páginas lidas
function totalPaginasLidas(): number {
  return paginas
    .filter((_, i) => lido[i] === true)
    .reduce((soma, pg) => soma + pg, 0);
}
console.log("Total de páginas lidas:", totalPaginasLidas());

// Função para exibir estatísticas gerais da biblioteca
function exibirEstatisticas(): void {
  console.log("\n=== ESTATÍSTICAS ===");
  console.log(`Total de livros: ${totalLivros()}`);
  console.log(`Livros lidos: ${totalLidos()} (${percentualLidos().toFixed(2)}%)`);
  console.log(`Média das avaliações: ${mediaAvaliacoes().toFixed(2)}`);
  console.log(`Livro melhor avaliado: ${livrosMelhorAvaliados().join(', ')}`);
  console.log(`Total de páginas lidas: ${totalPaginasLidas()}`);
}

exibirEstatisticas();

// Função para exibir por década
function exibirPorDecada(): void {
  console.log("\n=== POR DÉCADA ===");

  const grupos: { decada: number; livros: string[] }[] = [];

  titulo.forEach((titulo, i) => {
    const decada = Math.floor(ano[i] / 10) * 10;

    let grupo = grupos.find(g => g.decada === decada);

    if (!grupo) {
      grupo = { decada, livros: [] };
      grupos.push(grupo);
    }

    grupo.livros.push(titulo);
  });

  grupos.sort((a, b) => a.decada - b.decada);

  grupos.forEach(grupo => {
    console.log(`${grupo.decada}s: ${grupo.livros.join(", ")}`);
  });
}

exibirPorDecada();