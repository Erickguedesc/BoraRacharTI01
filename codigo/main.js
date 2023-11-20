const apiURL = 'https://jsonserver-bora-rachar.juliamedeiros7.repl.co/';

// Função para validar a senha usando a expressão regular
function validarSenha(senha) {
    const regexSenha = /^(?=.*[A-Z])(?=.*[*!#@$%&])(?=.*[0-9])(?=.*[a-z]).{6,15}$/;
    return regexSenha.test(senha);
    
}


// Função para criar conta
function criarconta() {
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;
    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmarSenha").value;

    // Verifica se todos os campos estão preenchidos
    if (!nome || !email || !telefone || !senha || !confirmarSenha) {
        alert("Por favor, preencha todos os campos do formulário.");
        return;
    }

    // Verifica se o email é válido (contém '@')
    if (email.indexOf('@') === -1) {
        alert("O endereço de e-mail deve conter o caractere '@'.");
        return;
    }

    // Verifica se a senha tem pelo menos 6 caracteres e atende aos critérios da expressão regular
    if (senha.length < 6 || !validarSenha(senha)) {
        alert("A senha deve conter pelo menos 6 e no máximo 15 caracteres, incluindo pelo menos uma letra maiúscula, letra minúscula, um número e um caractere especial entre os seguintes: !, #, $, %, &. EX: Senha@123");
        return;
    }

    // Verifica se as senhas são iguais
    if (senha !== confirmarSenha) {
        alert("As senhas não coincidem. Por favor, digite as senhas novamente.");
        return;
    }

    // Verifica se o email já está registrado
    const contaJSON = localStorage.getItem(email);

    if (contaJSON !== null) {
        // A conta já existe
        alert("O email já foi cadastrado. Por favor, escolha outro email ou faça login.");
        return;
    }
    
       // Verifica se o telefone contém apenas números
       if (!/^\d+$/.test(telefone)) {
        alert("O campo de telefone deve conter apenas números.");
        return;
    }

    // Agora pode criar a conta, pois o email não está duplicado e a senha é válida.
    const novaConta = {
        nome: nome,
        email: email,
        telefone: telefone,
        senha: senha,
    };

    // Armazena os dados da nova conta no localStorage
    localStorage.setItem(email, JSON.stringify(novaConta));

    alert("Conta criada com sucesso!");

    // Limpa o formulário
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("telefone").value = "";
    document.getElementById("senha").value = "";
    document.getElementById("confirmarSenha").value = "";
}

// Funcão para limpar o formulário
function Limpar() {
    // Acesse os campos do formulário e redefina seus valores
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("telefone").value = "";
    document.getElementById("senha").value = "";
    document.getElementById("confirmarSenha").value = "";
}

// Função para o usuário excluir um email cadastrado anteriormente e solicitar uma senha para excluir esse email
function excluirConta() {
    const emailParaExcluir = prompt("Digite o email da conta que deseja excluir:");
    if (emailParaExcluir === null) {
        return; // O usuário cancelou a operação
    }

    const senhaParaExcluir = prompt("Digite a senha para confirmar a exclusão da conta:");
    if (senhaParaExcluir === null) {
        return; // O usuário cancelou a operação
    }

    // Verificar se o email está registrado no localStorage
    const contaJSON = localStorage.getItem(emailParaExcluir);
    if (contaJSON === null) {
        alert("O email não está registrado. Nenhuma conta foi excluída.");
        return;
    }

    // Converter a conta armazenada no localStorage de volta em um objeto
    const conta = JSON.parse(contaJSON);

    // Verificar se a senha fornecida coincide com a senha da conta
    if (senhaParaExcluir !== conta.senha) {
        alert("Senha incorreta. Nenhuma conta foi excluída.");
        return;
    }

    // Se a senha estiver correta, exclua a conta do localStorage
    localStorage.removeItem(emailParaExcluir);
    alert("Conta excluída com sucesso.");
}




//LÓGICA LOGIN
document.addEventListener("submit", async (event) => {
    const login = document.getElementById('login');
    
    if (login.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();

        const email = document.getElementById('email').value;
        const senha = document.getElementById('senha').value;

        try {
            const response = await fetch(`${apiURL}/users?email=${email}&senha=${senha}`);
            const userData = await response.json();

            if (userData.length > 0) {
                const userId = userData[0].id;
                localStorage.setItem('loggedInUser', userId);
                alert("Login successful!");
                window.location.href = 'divisions/divisions.html';
            } else {
                alert("Invalid email or password.");
            }
        } catch (error) {
            console.error('Error fetching user:', error);
        }

    } else {
        event.preventDefault();
        event.stopPropagation();
        login.classList.add('was-validated');
    }
});
//LÓGICA LOGIN

