const apiURL = 'https://jsonserver-bora-rachar.juliamedeiros7.repl.co';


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

// Função para atualizar o conteúdo HTML com os dados do usuario cadastrado no json server
function updateAlbumDetails(user) {
    document.getElementById('avatar').setAttribute("src", `${user.avatar}`);
    document.getElementById('name').textContent = user.name;
    document.getElementById('email').textContent = user.email;
    document.getElementById('phone').textContent = user.phone;
}

document.addEventListener("DOMContentLoaded", () => {
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
        const userId = parseInt(loggedInUser, 10);
        fetchUser(userId).then((data) => {
            user = data;
            document.title = `Bora Rachar - Conta de ${user.name}`;
            document.getElementById("account-avatar").setAttribute("src", `${user.avatar}`);
            document.getElementById("account-name").textContent = user.name;
            updateAlbumDetails(user);
        });
    } else {
        console.error('No user data found.');
    }

    document.getElementById("account-button").addEventListener("click", () => {
        menuToggle();
    });
});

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