const apiURL = 'https://jsonserver-bora-rachar.juliamedeiros7.repl.co';

document.addEventListener("DOMContentLoaded", () => {
    localStorage.setItem('loggedInUser', '');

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
                        id: users.length + 1,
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
                            localStorage.setItem('loggedInUser', users.length + 1);
                            window.location.href = 'login.html'; // ao fazer cadastro ir para pagina de login // 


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

document.addEventListener("click", (event) => {
    if (event.target.classList.contains("toggle-visibility")) {
        const senha = event.target.closest(".input-group").querySelector(".form-control");
        const showEye = event.target.querySelector(".show-eye");
        const hideEye = event.target.querySelector(".hide-eye");
        if (senha.type === "password") {
            senha.type = "text";
            hideEye.classList.add("d-none");
            showEye.classList.remove("d-none");
        } else {
            senha.type = "password";
            hideEye.classList.remove("d-none");
            showEye.classList.add("d-none");
        }
    }
});