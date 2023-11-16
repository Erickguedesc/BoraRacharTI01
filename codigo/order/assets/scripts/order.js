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