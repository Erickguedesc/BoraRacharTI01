const apiURL = 'https://jsonserver-bora-rachar.juliamedeiros7.repl.co';

document.addEventListener("DOMContentLoaded", () => {
    document.addEventListener("submit", async (event) => {
        const cadastro = document.getElementById("cadastro");

        if (cadastro.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();

            const nome = document.getElementById('nomeCadastro').value;
            const email = document.getElementById('emailCadastro').value;
            const telefone = document.getElementById('telefoneCadastro').value;
            const senha = document.getElementById('senhaCadastro').value;
            const confirmarSenha = document.getElementById('confirmarSenhaCadastro').value;

            let emailUtilizado = false;
            let telefoneUtilizado = false;

            try {
                const response = await fetch(`${apiURL}/users?email=${email}`);
                const emailDB = await response.json();

                if (emailDB.length > 0) {
                    emailUtilizado = true;
                }
            } catch (error) {
                console.error('Error fetching user:', error);
            }

            try {
                const response = await fetch(`${apiURL}/users?phone=${telefone}`);
                const telefoneDB = await response.json();

                if (telefoneDB.length > 0) {
                    telefoneUtilizado = true;
                }
            } catch (error) {
                console.error('Error fetching user:', error);
            }

            if (!/^[a-zA-Z\u00C0-\u017F ]+$/.test(nome)) {
                alert("O nome deve conter apenas letras e espaços.");
            } else if (emailUtilizado) {
                alert("Email já utilizado em outra conta.");
            } else if (telefone.length != 11) {
                alert("O telefone deve ter ter exatos 11 números (incluindo DDD).");
            } else if (telefoneUtilizado) {
                alert("Telefone já utilizado em outra conta.");
            } else if (senha.length < 8 || senha.length > 16) {
                alert("A senha deve ter pelo menos 8 e no máximo 16 caracteres.");
            } else if ((senha.match(/\d/g) || []).length < 4) {
                alert("A senha deve conter pelo menos 4 dígitos.");
            } else if (!/[A-Z]/.test(senha)) {
                alert("A senha deve conter pelo menos uma letra maiúscula.");
            } else if (!/[a-z]/.test(senha)) {
                alert("A senha deve conter pelo menos uma letra minúscula.");
            } else if (!/\W/.test(senha)) {
                alert("A senha deve conter pelo menos um caractere especial.");
            } else if (senha !== confirmarSenha) {
                alert("As duas senhas digitadas não são iguais.");
            } else {
                try {
                    const response = await fetch(`${apiURL}/users`);
                    const users = await response.json();

                    const requestBody = JSON.stringify({
                        id: users.lenght + 1,
                        name: nome,
                        password: senha,
                        email: email,
                        phone: telefone,
                        avatar: "https://cdn-icons-png.flaticon.com/512/6017/6017051.png",
                        mensage: ""
                    });

                    try {
                        const response = await fetch(`${apiURL}/users`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: requestBody,
                        });

                        if (response.ok) {
                            alert('Cadastro realizado com sucesso!');
                            localStorage.setItem('loggedInUser', users.lenght + 1);
                        } else {
                            console.error('Error while adding new user:', response.statusText);
                        }
                    } catch (error) {
                        console.error('Error fetching users:', error);
                    }
                } catch (error) {
                    console.error('Error fetching users:', error);
                }
            }

        } else {
            event.preventDefault();
            event.stopPropagation();
            cadastro.classList.add('was-validated');
        }
    });
});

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