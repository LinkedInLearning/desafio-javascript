class Livro {
  

  constructor(titulo,autor,isbn,numeroDeCopias) {
    this.titulo = titulo;
    this.autor = autor;
    this.isbn = isbn;
    this.numeroDeCopias = numeroDeCopias
  }

  getDisponibilidade(){
    return this.numeroDeCopias == 0 ? "Fora de estoque" 
        : this.numeroDeCopias <= 10 ? "Estoque baixo": 
        "Em estoque";
  }

  vender(numeroDeCopiasVendida = 1){
    this.numeroDeCopias -= numeroDeCopiasVendida;
  }

  repor(numeroDeCopiasReposta=5){
    this.numeroDeCopias += numeroDeCopiasReposta;
  }

}

// Exemplo de criação de um livro
const meuLivro = new Livro("O Senhor dos Anéis", "J.R.R. Tolkien", "978-8595086326", 5);

console.log(meuLivro.getDisponibilidade()); // "estoque baixo"

meuLivro.vender(3);
console.log(meuLivro.numeroDeCopias);     // 2

meuLivro.repor();                     // Soma o padrão (5)
console.log(meuLivro.numeroDeCopias);     // 7
console.log(meuLivro.getDisponibilidade()); // "estoque baixo"