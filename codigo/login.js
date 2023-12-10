const apiURL = 'https://jsonserver-bora-rachar.juliamedeiros7.repl.co';

document.addEventListener("DOMContentLoaded", () => {
    localStorage.setItem('loggedInUser', '');

    document.addEventListener("submit", async (event) => {
        const login = document.getElementById("login");

        if (login.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();

            const email = document.getElementById('emailLogin').value;
            const senha = document.getElementById('senhaLogin').value;

            try {
                const response = await fetch(`${apiURL}/users?email=${email}&password=${senha}`);
                const userData = await response.json();

                if (userData.length > 0) {
                    const userId = userData[0].id;
                    localStorage.setItem('loggedInUser', userId);
                    alert("Login realizado com sucesso!");
                    window.location.href = 'groups/groups.html';
                } else {
                    alert("Email e/ou senha inválido/s.");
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
});

document.getElementById("toggle-visibility").addEventListener("click", () => {
    const senhaLogin = document.getElementById("senhaLogin");
    const showEye = document.getElementById("show-eye");
    const hideEye = document.getElementById("hide-eye");
    if (senhaLogin.type === "password") {
        senhaLogin.type = "text";
        hideEye.classList.add("d-none");
        showEye.classList.remove("d-none");
    } else {
        senhaLogin.type = "password";
        hideEye.classList.remove("d-none");
        showEye.classList.add("d-none");
    }
});