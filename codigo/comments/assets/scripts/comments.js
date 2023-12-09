// Acessando a url da API server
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


//MENU CONTA
function menuToggle() {
  const toggleMenu = document.getElementById("account-menu");
  toggleMenu.classList.toggle("active");
}

document.addEventListener("DOMContentLoaded", () => {
  const loggedInUser = localStorage.getItem('loggedInUser');
  if (loggedInUser) {
    const userId = parseInt(loggedInUser, 10);
    fetchUser(userId).then((data) => {
      user = data;
      document.getElementById("account-avatar").setAttribute("src", `${user.avatar}`);
      document.getElementById("account-name").textContent = user.name;
    });
  } else {
    console.error('No user data found.');
  }

  document.getElementById("account-button").addEventListener("click", () => {
    menuToggle();
  });
});

//MENU CONTA


// Recebe mensagem  do  usuario
// Obtém o elemento do botão
const botao = document.getElementById("botao");

// Adiciona um evento de clique ao botão
botao.addEventListener("click", () => {
  // Obtém a mensagem do usuário
  const comment = document.getElementById("mensagem").value;

  //Passa mensagem do usuario  para  objeto  usuarioFicticio
  usuarioFicticio.mensagem = comment;
  console.log(usuarioFicticio.mensagem);

});

// Cria objeto usuario
var usuarioFicticio = {
  "name": "Cristina",
  "imagem": "https://mdbcdn.b-cdn.net/img/Photos/Avatars/img%20(4).webp",
  "mensagem": comment,
};

// Apaga campo de comentário após clicar em "Adicionar comentário"
document.getElementById("botao").addEventListener("click", () => {
  const comment = document.getElementById("mensagem");
  comment.value = "";
});


// Adiciona um contador
let contador = 0;
document.getElementById("botao").addEventListener("click", () => {
  contador++;

  // Chama a função para adicionar o elemento quando a página é carregada
  var novoComentario = document.createElement("div");
  novoComentario.className = "card mb-4";
  novoComentario.id = `card-${contador}`;

  novoComentario.innerHTML = `
    <div class="card-body">
      <p>${usuarioFicticio.mensagem}</p>
      <div class="d-flex justify-content-between">
        <div class="d-flex flex-row align-items-center">
          <img src="${usuarioFicticio.imagem}" alt="avatar" width="25" height="25" />
          <p class="small mb-0 ms-2">${usuarioFicticio.name}</p>
          <div class="deletar">
            <button type="button" class="btn btn-secondary btn-sm btn-deletar">Deletar</button>
          </div>
        </div>
      </div>
    </div>
  `;

  // Adiciona o novo elemento ao contêiner na página
  document.getElementById("comment").appendChild(novoComentario);
});

// Função para deletar o comentário pelo ID do card
document.getElementById("comment").addEventListener("click", (event) => {
  if (event.target.classList.contains("btn-deletar")) {
    // Obtém o elemento pai do botão (div com a classe "card")
    var card = event.target.closest(".card");

    // Remove o elemento correspondente
    if (card) {
      card.remove();
    }
  }
});