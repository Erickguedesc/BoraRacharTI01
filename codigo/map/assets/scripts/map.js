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