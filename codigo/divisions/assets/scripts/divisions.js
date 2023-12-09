async function fetchUser(id) {
    try {
        const response = await fetch(`https://jsonserver-bora-rachar.juliamedeiros7.repl.co/users/${id}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching JSON::', error);
    }
}

let user = [];

// Função para criar dinamicamente as opções do select com base nos membros obtidos
function criarOpcoesSelectComMembrosDoGrupo(membrosDoGrupo) {
    const select = document.getElementById('filtroMembro');

    // Limpa as opções do select antes de adicionar as novas
    select.innerHTML = '';

    // Adiciona a opção "Membros" como o primeiro elemento
    const optionTodos = document.createElement('option');
    optionTodos.value = 'todos';
    optionTodos.textContent = 'Membros';
    select.appendChild(optionTodos);
    
    membrosDoGrupo.forEach(membro => {
        const option = document.createElement('option');
        option.value = membro;
        option.textContent = membro;
        select.appendChild(option);
    });
}

// Função para buscar a lista de membros a partir do arquivo JSON e exibi-los
function loadMembersDoGrupo(membrosDoGrupo) {
    const dividirComDiv = document.getElementById('dividirCom');

    // Limpa o conteúdo antes de adicionar os novos membros do grupo
    dividirComDiv.innerHTML = '';

    membrosDoGrupo.forEach(membro => {
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.value = membro;
        checkbox.id = membro;

        const label = document.createElement('label');
        label.appendChild(checkbox);
        label.appendChild(document.createTextNode(membro));

        dividirComDiv.appendChild(label);
    });
}

// Função para adicionar a taxa de serviço no servidor
function adicionarTaxa() {
    const produtoValor = document.getElementById('produtoValor').value / 100;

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
        id: 0,
        name: "Taxa de serviço",
        price: parseFloat(produtoValor),
        members: pessoasSelecionadas
    };

    // Enviar o novo item para o servidor
    fetch('https://jsonserver-bora-rachar.juliamedeiros7.repl.co/products', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(novoItem),
    })
        .then(response => response.json())
        .then(data => {
            // Limpar o formulário após o envio bem-sucedido
            limparFormulario();
            // Carregar novamente os itens do servidor após adicionar um novo
            carregarItensDoServidor();
        })
        .catch(error => console.error('Erro:', error));
}

// Função para limpar o formulário após o envio
function limparFormulario() {
    document.getElementById('produtoNome').value = '';
    document.getElementById('produtoValor').value = '';
    document.querySelectorAll('#dividirCom input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = false;
    });
}

// Função para adicionar um novo item no servidor
function adicionarItem(idGrupo) {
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

    if (!produtoNome || !produtoValor || pessoasSelecionadas.length === 0 || !idGrupo) {
        alert("Preencha todos os campos e selecione um grupo!");
        return;
    }

    const novoItem = {
        name: produtoNome,
        price: parseFloat(produtoValor),
        members: pessoasSelecionadas,
        idGroup: idGrupo // Adiciona o id do grupo ao novo item
    };

    // Enviar o novo item para o servidor
    fetch('https://jsonserver-bora-rachar.juliamedeiros7.repl.co/products', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(novoItem),
    })
        .then(response => response.json())
        .then(data => {
            // Limpar o formulário após o envio bem-sucedido
            limparFormulario();
            // Carregar novamente os itens do servidor após adicionar um novo
            carregarItensDoServidor();
            // Verifique se há uma taxa de serviço definida
            const taxaDeServico = parseFloat(document.getElementById('taxaDeServico').value);
            if (!isNaN(taxaDeServico)) {
                adicionarTaxaDeServico(taxaDeServico, pessoasSelecionadas);
            }

            // Chama a função para excluir o item usando o ID retornado pelo servidor
            if (confirm("Deseja excluir este item recém-adicionado?")) {
                excluirUltimoItem();
            }
        })
        .catch(error => console.error('Erro:', error));
}


// Função para editar um item no servidor JSON
function editarItem(index) {
    fetch('https://jsonserver-bora-rachar.juliamedeiros7.repl.co/products')
        .then(response => response.json())
        .then(items => {
            const item = items[index];
            if (item) {
                const opcao = prompt("Qual informação você deseja editar? (nome, preço, membros)");
                if (opcao === "nome") {
                    const novoNome = prompt("Novo nome do produto:", item.name);
                    if (novoNome !== null) {
                        item.name = novoNome;
                        return fetch(`https://jsonserver-bora-rachar.juliamedeiros7.repl.co/products/${item.id}`, {
                            method: 'PUT',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify(item),
                        });
                    }
                } else if (opcao === "preço") {
                    const novoValor = prompt("Novo valor do produto:", item.price);
                    if (novoValor !== null) {
                        item.price = parseFloat(novoValor);
                        return fetch(`https://jsonserver-bora-rachar.juliamedeiros7.repl.co/products/${item.id}`, {
                            method: 'PUT',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify(item),
                        });
                    }
                } else if (opcao === "membros") {
                    const novoDividirCom = prompt("Nova lista de pessoas para dividir:", item.members.join(", "));
                    if (novoDividirCom !== null) {
                        item.members = novoDividirCom.split(",").map(s => s.trim());
                        return fetch(`https://jsonserver-bora-rachar.juliamedeiros7.repl.co/products/${item.id}`, {
                            method: 'PUT',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify(item),
                        });
                    }
                }
            }
        })
        .then(() => {
            return fetch('https://jsonserver-bora-rachar.juliamedeiros7.repl.co/products');
        })
        .then(response => response.json())
        .then(data => {
            atualizarTabela(data);
        })
        .catch(error => {
            console.error('Erro ao editar o item:', error);
            // Lógica para lidar com o erro, como exibir uma mensagem para o usuário
        });
}

// Função para excluir o último item adicionado no servidor JSON
function excluirUltimoItem() {
    fetch('https://jsonserver-bora-rachar.juliamedeiros7.repl.co/products')
        .then(response => response.json())
        .then(items => {
            const ultimoItem = items[items.length - 1]; // Obtém o último item adicionado
            if (ultimoItem) {
                excluirItem(ultimoItem.id); // Chama a função excluirItem com o ID do último item
            }
        })
        .catch(error => {
            console.error('Erro ao encontrar o último item:', error);
        });
}

// Função para excluir um item no servidor JSON usando fetch API
async function excluirItem(itemId) {
    if (confirm("Tem certeza de que deseja excluir este item?")) {
        try {
            const response = await fetch(`https://jsonserver-bora-rachar.juliamedeiros7.repl.co/products/${itemId}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                const data = await response.json();
                console.log(data.message); // Mensagem de sucesso da exclusão
                carregarItensDoServidor();
                atualizarTabela();
            } else {
                const errorData = await response.json();
                console.error(errorData.error); // Mensagem de erro, se houver
            }
        } catch (error) {
            console.error("Ocorreu um erro ao excluir o item:", error);
        }
    }
}

// Função para atualizar a tabela com os itens do servidor
function atualizarTabela(itens) {
    const tabela = document.getElementById('tabela');
    const tbody = tabela.querySelector('tbody');
    tbody.innerHTML = '';
    const filtroMembro = document.querySelector('#filtroMembro').value;

    let total = 0; // Inicializa o total como zero
    let totalPorMembro = {}; // Inicializa o total de taxa de serviço por membro

    tbody.innerHTML = '';
    itens.forEach((item, index) => {
        if (filtroMembro === 'todos' || item.members.includes(filtroMembro)) {
            const newRow = tbody.insertRow();
            newRow.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.name}</td>
            <td>R$ ${item.price.toFixed(2)}</td>
            <td>${item.members}</td>
            <td><button type="button" class="btn btn-warning editar-btn">Editar</button></td>
            <td><button type="button" class="btn btn-danger excluir-btn" data-id="${item.id}">Excluir</button></td>
        `;
            // Adiciona o preço do item ao total
            total += item.price; // Adiciona o preço do item ao total

            // Verifica se o item está associado a mais de um membro
            if (item.members.length > 1) {
                const valorDividido = item.price / item.members.length; // Calcula o valor dividido

                // Atribui o valor dividido a cada membro do item
                item.members.forEach(member => {
                    if (!totalPorMembro[member]) {
                        totalPorMembro[member] = 0;
                    }
                    totalPorMembro[member] += valorDividido;
                });
            } else {
                // Se o item está associado a apenas um membro, atribui o valor normalmente
                const member = item.members[0];
                if (!totalPorMembro[member]) {
                    totalPorMembro[member] = 0;
                }
                totalPorMembro[member] += item.price;
            }
        }
    });

    // Adicionando os event listeners para os botões de edição e exclusão
    const editarButtons = document.querySelectorAll('.editar-btn');
    editarButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            editarItem(index); // Chama a função editarItem com o índice
        });
    });

    const excluirButtons = document.querySelectorAll('.excluir-btn');
    excluirButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const productId = event.target.dataset.id; // Obtém o ID do produto a partir do atributo data-id
            if (confirm("Tem certeza de que deseja excluir este item?")) {
                excluirItem(productId); // Chama a função excluirItem com o ID correto do produto a ser excluído
            }
        });
    });

    // Mostra o total na barra de total
    const totalElement = document.getElementById('total');

    if (filtroMembro !== 'todos') {
        const totalFiltrado = Object.keys(totalPorMembro)
            .filter(member => member === filtroMembro)
            .reduce((acc, member) => acc + totalPorMembro[member], 0);

        totalElement.textContent = `R$ ${totalFiltrado.toFixed(2)}`;
    } else {
        totalElement.textContent = `R$ ${total.toFixed(2)}`;
    }

    // Exibe os totais individuais por membro
    console.log(totalPorMembro); // Aqui você pode exibir ou usar os totais individuais por membro como preferir
}

// Função para carregar itens do servidor e atualizar a tabela
function carregarItensDoServidor(idGrupo) {
    fetch(`https://jsonserver-bora-rachar.juliamedeiros7.repl.co/products?idGrupo=${idGrupo}`)
        .then(response => response.json())
        .then(data => {
            atualizarTabela(data); // Atualizar a tabela com os dados recebidos do servidor
        })
        .catch(error => console.error('Erro:', error));
}


document.getElementById("adicionarServiceCharge").addEventListener("click", () => {
    const taxaDeServicoInput = document.getElementById('taxa');
    const taxaDeServico = taxaDeServicoInput.value;

    if (taxaDeServico.trim() === '') {
        alert("Insira um valor para a taxa de serviço!");
        return;
    }

    const valorDaTaxa = parseFloat(taxaDeServico);
    if (isNaN(valorDaTaxa) || valorDaTaxa <= 0) {
        alert("Insira um valor válido para a taxa de serviço!");
        return;
    }

    // Convertendo a porcentagem para o valor decimal
    const taxaDecimal = valorDaTaxa / 100;

    // Simulando o envio da taxa de serviço para um servidor
    const endpoint = 'https://jsonserver-bora-rachar.juliamedeiros7.repl.co/groups/1'; // Endpoint do servidor
    fetch(endpoint, {
        method: 'PATCH', // Método PATCH para atualizar os dados
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ serviceCharge: taxaDecimal }) // Envia a taxa de serviço no corpo da requisição
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro ao enviar a taxa de serviço.'); // Tratamento de erro
            }
            return response.json();
        })
        .then(data => {
            // Se a resposta for bem-sucedida, você pode tratar a resposta ou fazer outras operações necessárias
            console.log('Taxa de serviço atualizada:', data);
            const serviceChargeButton = document.getElementById('service-charge');
            serviceChargeButton.textContent = `${valorDaTaxa.toFixed(1)}%`;
            serviceChargeButton.classList.remove('btn-outline-light');
            serviceChargeButton.disabled = true;
        })
        .catch(error => {
            console.error('Erro:', error.message); // Tratamento de erro
            alert('Ocorreu um erro ao enviar a taxa de serviço.');
        });
});

// Função para obter o grupo por ID
async function getGroupById(id) {
    try {
        const response = await fetch('https://jsonserver-bora-rachar.juliamedeiros7.repl.co/groups');
        const groups = await response.json();
        return groups.find(grupo => grupo.id === parseInt(id, 10));
    } catch (error) {
        console.error('Erro ao buscar grupos:', error);
        return null;
    }
}

//-----------------------------------------------------------------------------------------------------------------------------------------------------------------

//MENU CONTA
function menuToggle() {
    const toggleMenu = document.getElementById("account-menu");
    toggleMenu.classList.toggle("active");
}
//MENU CONTA

// Event listener para carregar os itens ao carregar a página
document.addEventListener("DOMContentLoaded", async () => {
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
        const userId = parseInt(loggedInUser, 10);
        fetchUser(userId).then((data) => {
            user = data;
            document.title = `Bora Rachar - Divisões de ${user.name}`;
            document.getElementById("account-avatar").setAttribute("src", `${user.avatar}`);
            document.getElementById("account-name").textContent = user.name;
        });
    } else {
        console.error('No user data found.');
    }

    const idGrupo = localStorage.getItem('idGroup'); // Recuperando o id do grupo

    if (idGrupo) {
        console.log('ID do Grupo:', idGrupo);
        const grupoEncontrado = await getGroupById(idGrupo); // Função para obter o grupo por ID

        if (grupoEncontrado) {
            console.log('Grupo encontrado:', grupoEncontrado);
            const membrosDoGrupo = grupoEncontrado.members;
            console.log('Membros do grupo:', membrosDoGrupo);
            // Agora você pode usar membrosDoGrupo como necessário
            criarOpcoesSelectComMembrosDoGrupo(membrosDoGrupo); // Exemplo de função que utiliza membros do grupo
            loadMembersDoGrupo(membrosDoGrupo); // Exemplo de função que utiliza membros do grupo

            //
            const botaoAdicionar = document.getElementById('adicionar'); // Supondo que haja um botão "Adicionar" na sua interface
            botaoAdicionar.addEventListener('click', () => {
                adicionarItem(idGrupo); // Chama adicionarItem() passando o idGrupo
            });

        } else {
            console.log('Grupo não encontrado com o ID:', idGrupo);
        }
    } else {
        console.log('Nenhum ID de Grupo encontrado no Local Storage.');
    }

    document.getElementById("account-button").addEventListener("click", () => {
        menuToggle();
    });

    document.querySelector('#filtroMembro').addEventListener('change', () => {
        carregarItensDoServidor(idGrupo); // Recarrega os itens ao alterar o filtro
    });
    carregarItensDoServidor(idGrupo);
});