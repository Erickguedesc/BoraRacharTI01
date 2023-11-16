// Função para salvar o valor da taxa de serviço no Local Storage
function salvarTaxaServico() {
    const taxaInput = document.getElementById('taxa');
    const taxaValor = taxaInput.value;
    
    if (taxaValor) {
        localStorage.setItem('taxaServico', taxaValor);
    }
}

// Função para carregar o valor da taxa de serviço do Local Storage
function carregarTaxaServico() {
    const taxaInput = document.getElementById('taxa');
    const taxaValor = localStorage.getItem('taxaServico');
    
    if (taxaValor) {
        taxaInput.value = taxaValor;
    }
}

// Carregar o valor da taxa de serviço ao carregar a página
carregarTaxaServico();

// Função para buscar a lista de membros a partir do arquivo JSON
async function fetchProducts(){
    try {
        const response = await fetch(`assets/data/membros.json`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(`Erro ao buscar os dados: `, error);
    }
}

// Função para buscar a lista de membros a partir do arquivo JSON e exibi-los
async function loadMembers() {
    try {
        const data = await fetchProducts(); 

        const dividirComDiv = document.getElementById('dividirCom');

        // Iterar pelos dados do JSON e criar elementos HTML
        data.forEach(membro => {
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.value = membro.nome;
            checkbox.id = membro.nome;

            const label = document.createElement('label');
            label.appendChild(checkbox);
            label.appendChild(document.createTextNode(membro.nome));

            dividirComDiv.appendChild(label);
        });
    } catch (error) {
        console.error('Erro ao buscar e exibir os dados: ', error);
    }
}

// Chame a função para buscar e exibir os membros quando necessário
loadMembers();

// Função para adicionar um novo item
function adicionarItem() {
    const produtoNome = document.getElementById('produtoNome').value;
    const produtoValor = document.getElementById('produtoValor').value;

    // Obter as pessoas selecionadas
    const pessoasSelecionadas = [];
    const checkboxes = document.querySelectorAll('#dividirCom input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
            pessoasSelecionadas.push(checkbox.value);
        }
    });

    if (!produtoNome || !produtoValor || pessoasSelecionadas.length === 0) {
        alert("Preencha todos os campos!");
        return;
    }

    const novoItem = {
        nome: produtoNome,
        valor: parseFloat(produtoValor),
        dividirCom: pessoasSelecionadas
    };

    // Recuperar os itens existentes do Local Storage
    let itens = JSON.parse(localStorage.getItem('itens')) || [];

    // Adicionar o novo item à lista
    itens.push(novoItem);

    // Atualizar o Local Storage
    localStorage.setItem('itens', JSON.stringify(itens));

    // Limpar o formulário
    document.getElementById('produtoNome').value = '';
    document.getElementById('produtoValor').value = '';
    document.getElementById('dividirCom').value = 'Dividir com:';

    // Atualizar a tabela
    atualizarTabela(itens);
}

// Função para atualizar a tabela com os itens
function atualizarTabela(itens) {
    const tabela = document.getElementById('tabela');
    const tbody = tabela.querySelector('tbody');
    tbody.innerHTML = '';

    itens.forEach((item, index) => {
        const newRow = tbody.insertRow();
        newRow.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.nome}</td>
            <td>R$ ${item.valor.toFixed(2)}</td>
            <td>${item.dividirCom}</td>
            <td><button type="button" class="btn btn-warning" onclick="editarItem(${index})">Editar</button></td>
            <td><button type="button" class="btn btn-danger" onclick="excluirItem(${index})">Excluir</button></td>
        `;
    });
}

// Função para editar um item
function editarItem(index) {
    const itens = JSON.parse(localStorage.getItem('itens')) || [];
    const item = itens[index];
    if (item) {
        const opcao = prompt("Qual informação você deseja editar? (nome, valor, dividirCom)");
        if (opcao === "nome") {
            const novoNome = prompt("Novo nome do produto:", item.nome);
            if (novoNome !== null) {
                item.nome = novoNome;
                localStorage.setItem('itens', JSON.stringify(itens));
                atualizarTabela(itens);
            }
        } else if (opcao === "valor") {
            const novoValor = prompt("Novo valor do produto:", item.valor);
            if (novoValor !== null) {
                item.valor = parseFloat(novoValor);
                localStorage.setItem('itens', JSON.stringify(itens));
                atualizarTabela(itens);
            }
        } else if (opcao === "dividirCom") {
            const novoDividirCom = prompt("Nova lista de pessoas para dividir:", item.dividirCom.join(", "));
            if (novoDividirCom !== null) {
                item.dividirCom = novoDividirCom.split(",").map(s => s.trim());
                localStorage.setItem('itens', JSON.stringify(itens));
                atualizarTabela(itens);
            }
        }
    }
}

// Função para excluir um item
function excluirItem(index) {
    const itens = JSON.parse(localStorage.getItem('itens')) || [];
    if (confirm("Tem certeza de que deseja excluir este item?")) {
        itens.splice(index, 1);
        localStorage.setItem('itens', JSON.stringify(itens));
        atualizarTabela(itens);
    }
}

// Evento para adicionar um novo item
document.getElementById('adicionar').addEventListener('click', adicionarItem);

// Carregar itens do Local Storage e atualizar a tabela
const itens = JSON.parse(localStorage.getItem('itens')) || [];
atualizarTabela(itens);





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
            document.title = `Bora Rachar - Grupos de ${user.name}`;
        });
    } else {
        console.error('No user data found.');
    }

    document.getElementById("account-button").addEventListener("click", () => {
        menuToggle();
    });
});