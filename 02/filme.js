class Filme{
  constructor(titulo,direcao,genero,ano,avaliacao){
    this.titulo = titulo;
    this.direcao = direcao;
    this.genero = genero;
    this.ano = ano;
    this.avaliacao = avaliacao;
  }


  obterResumo(){
    return `${this.titulo}, um filme de ${this.genero}\n dirigido por: ${this.direcao}, foi lancado em ${this.ano},\n Recebeu uma avaliação de ${this.avaliacao}`;
  }

}

const meuFilme = new Filme("A Origem", "Christopher Nolan", "Ficção Científica", 2010, 9.8);
const outroFilme = new Filme("Interestelar", "Christopher Nolan", "Ficção Científica", 2014, 9.5);

console.log(meuFilme.obterResumo());
// Saída: "A Origem, um filme de Ficção Científica dirigido por Christopher Nolan foi lançado em 2010, recebeu uma avaliação de 9.8."

console.log(outroFilme.obterResumo());