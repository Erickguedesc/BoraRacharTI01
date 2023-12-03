const apiURL = 'https://jsonserver-bora-rachar.juliamedeiros7.repl.co';

document.addEventListener("DOMContentLoaded", () => {
    document.addEventListener("submit", async (event) => {
        const login = document.getElementById("login");

        if (login.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();

            const email = document.getElementById('emailLogin').value;
            const senha = document.getElementById('senhaLogin').value;

            try {
                const response = await fetch(`${apiURL}/users?email=${email}&senha=${senha}`);
                const userData = await response.json();

                if (userData.length > 0) {
                    const userId = userData[0].id;
                    localStorage.setItem('loggedInUser', userId);
                    alert("Login realizado com sucesso!");
                    window.location.href = 'divisions/divisions.html';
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