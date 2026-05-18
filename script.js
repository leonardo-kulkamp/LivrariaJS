let livros = require ('./listaLivros')

let maisBarato = 0;

for (let atual = 0; atual < livros.length; atual++){
    if (livros[atual].preco < livros [maisBarato].preco){
        maisBarato = atual;
    }
}

console.log(`O Livro mais barato custa: ${livros[maisBarato].preco} Reais e se Chama ${livros[maisBarato].titulo}`);