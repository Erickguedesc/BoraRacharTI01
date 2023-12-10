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
let users = [];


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
      console.log(userId)
      user = data;
      
      document.getElementById("account-avatar").setAttribute("src", `${user.avatar}`);
      document.getElementById("account-name").textContent = user.name;
      criaCardPrimeiro();
      criaCardClick();
    });
  } else {
    console.error('No user data found.');
  }

  document.getElementById("account-button").addEventListener("click", () => {
    menuToggle();
  });
});

//MENU CONTA


// Recebe mensagem do usuário
const botao = document.getElementById("botao");

// Adiciona um evento de clique ao botão
botao.addEventListener("click", () => {
  // Obtém a mensagem do usuário
  const comment = document.getElementById("mensagem").value;
  
  // Cria objeto usuarioFicticio
  let usuarioFicticio = {
    "name": `${user.name}`,
    "avatar": "https://cdn-icons-png.flaticon.com/512/6017/6017051.png",
    "mensagem": comment,
  };

  // Chama a função para criar o card
  criaCardClick(usuarioFicticio);
});




// Apaga campo de comentário após clicar em "Adicionar comentário"
document.getElementById("botao").addEventListener("click", () => {
  const comment = document.getElementById("mensagem");
  comment.value = "";
});


async function fetchUsers() {
  try {
    const response = await fetch(`${apiURL}/users`);
    const data = await response.json();
    console.log(data);
    return data;

  } catch (error) {
    console.error('Error fetching JSON:', error);
    throw error; // Rejeita a promise em caso de erro
  }
}


// Função criar cards com os comentários de todos os usuários que tem no json server
async function criaCardPrimeiro() {
  try {
    const users = await fetchUsers(); // Chama a função fetchUsers para obter os dados

    users.forEach((user) => {
      // Verifica se a propriedade "mensage" não está vazia
      if (user.mensage.trim() !== "") {
        // Cria um novo elemento div para o card
        var novoComentario = document.createElement("div");
        novoComentario.className = "card mb-4";

        // Monta o HTML do card com base nos dados do usuário
        novoComentario.innerHTML = `
          <div class="card-body">
            <p>${user.mensage}</p>
            <div class="d-flex justify-content-between">
              <div class="d-flex flex-row align-items-center">
                <img src="${user.avatar}" alt="avatar" width="25" height="25" />
                <p class="small mb-0 ms-2">${user.name}</p>
                <div class="deletar">
                  <button type="button" class="btn btn-secondary btn-sm btn-deletar">Deletar</button>
                </div>
              </div>
            </div>
          </div>
        `;

        // Adiciona o novo elemento ao contêiner na página
        document.getElementById("comment").appendChild(novoComentario);
      }
    });
  } catch (error) {
    console.error('Error creating cards:', error);
  }
}

// Função cria card quando o usuário logado escreve uma nova mensagem
function criaCardClick(usuarioFicticio) {
  let contador = 0;
  contador++;

  // Cria um novo elemento div para o card
  var novoComentario = document.createElement("div");
  novoComentario.className = "card mb-4";
  novoComentario.id = `card-${contador}`;

  novoComentario.innerHTML = `
    <div class="card-body">
      <p>${usuarioFicticio.mensagem}</p>
      <div class="d-flex justify-content-between">
        <div class="d-flex flex-row align-items-center">
          <img src="${usuarioFicticio.avatar}" alt="avatar" width="25" height="25" />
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
}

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