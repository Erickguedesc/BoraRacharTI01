// Função para criar conta //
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

    // Verifica se a senha tem pelo menos 6 caracteres
    if (senha.length < 6) {
        alert("A senha deve ter pelo menos 6 caracteres.");
        return;
    }

    // Verifica se o email já está registrado
    const contaJSON = localStorage.getItem(email);

    if (contaJSON !== null) {
        // A conta já existe
        alert("O email já foi cadastrado. Por favor, escolha outro email ou faça login.");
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


// funcão para limpar o formulario //
function Limpar() {
    // Acesse os campos do formulário e redefina seus valores
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("telefone").value = "";
    document.getElementById("senha").value = "";
    document.getElementById("confirmarSenha").value = "";
}


// função para o usuario excluir um email cadastrado anteriomente e solicitar uma senha senha para excluir esse email  //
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
