
// Criar um objeto com o texto que você deseja adicionar
var meuObjeto = {
        nome: "Fulano de Tal",
        email: "fulano@email.com",
        telefone: "99 99999999",
        senha : "senhasecreta",
    };

// Obter o elemento HTML onde você deseja adicionar o texto
//let nome = document.getElementById('nome');
let email = document.getElementById('email');
let telefone = document.getElementById('telefone');
let novaSenha = document.getElementById('novaSenha')


// Adicionar o texto do objeto ao elemento HTML
nome.textContent = meuObjeto.nome;
email.textContent = meuObjeto.email;
telefone.textContent = meuObjeto.telefone;


// Altera senha

function alterarSenha() {
    // Obter os valor do campo

    var novaSenha = document.getElementById('novaSenha').value;
            alert("Senha alterada");
            meuObjeto.senha = novaSenha;
            console.log(meuObjeto);
}
