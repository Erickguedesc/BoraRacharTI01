const apiURL = 'https://jsonserver-bora-rachar.juliamedeiros7.repl.co/';

async function fetchUser(id) {
    try {
        const response = await fetch(`${apiURL}/users/${id}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching JSON::', error);
    }
}

let user = [];

// Criar um objeto com o texto que você deseja adicionar
var meuObjeto = {
    nome: "Fulano de Tal",
    email: "fulano@email.com",
    telefone: "99 99999999",
    senha : "senhasecreta",
};

let novaSenha = document.getElementById('novaSenha');

// Altera senha
function alterarSenha() {
    // Obter os valor do campo

    var novaSenha = document.getElementById('novaSenha').value;
    alert("Senha alterada");
    meuObjeto.senha = novaSenha;
    console.log(meuObjeto);
}

//MENU CONTA
function menuToggle() {
    const toggleMenu = document.getElementById("account-menu");
    toggleMenu.classList.toggle("active");
}
//MENU CONTA

document.addEventListener("DOMContentLoaded", () => {
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
        const userId = parseInt(loggedInUser, 10);
        fetchUser(userId).then((data) => {
            user = data;
            document.title = `Bora Rachar - Conta de ${user.name}`;
        });
    } else {
        console.error('No user data found.');
    }

    document.getElementById("account-button").addEventListener("click", () => {
        menuToggle();
    });
});



if (document.getElementById('principal')) {
    // Obter o elemento HTML onde você deseja adicionar o texto
    let nome = document.getElementById('nome');
    let email = document.getElementById('email');
    let telefone = document.getElementById('telefone');


    // Adicionar o texto do objeto ao elemento HTML
    nome.textContent = meuObjeto.nome;
    email.textContent = meuObjeto.email;
    telefone.textContent = meuObjeto.telefone;
}