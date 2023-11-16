const apiURL = 'https://jsonserver-bora-rachar.juliamedeiros7.repl.co/';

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

async function fetchPageState(id) {
    try {
        const response = await fetch(`${apiURL}/users/${id}`);
        const data = await response.json();
        return data.pageState;
    } catch (error) {
        console.error('Error fetching page state:', error);
    }
}

let pageState = [];

async function handlePageChange() {
    try {
        const loggedInUserString = localStorage.getItem('loggedInUser');

        if (loggedInUserString) {
            const userId = JSON.parse(loggedInUserString);

            const groupsList = document.getElementById('groups-list');
            const groupsPageState = btoa(groupsList.innerHTML.replace(/\s{2,}/g, ' '));

            const response = await fetch(`${apiURL}/users/${userId}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ groupsPageState }),
            });

            if (response.ok) {
                console.log('Successfully updated page state in the database');
            } else {
                console.error('Error while updating page state:', response.statusText);
            }
        } else {
            console.error('No logged-in user data found.');
        }
    } catch (error) {
        console.error('Error during page change event:', error);
    }
}

let groups = [];

function createGroup (groupsList) {
    const group = document.createElement("li");
    group.className = "group list-group-item";
    group.innerHTML = `
    <div>
        <input type="text" placeholder="Nome do grupo" class="group-title form-control-dark fs-3">
        <button type="button" class="btn btn-primary" data-toggle="modal" data-target="#shareModal">
            <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 960 960" width="24">
                <path d="M720-80q-50 0-85-35t-35-85q0-7 1-14.5t3-13.5L322-392q-17 15-38 23.5t-44 8.5q-50 0-85-35t-35-85q0-50 35-85t85-35q23 0 44 8.5t38 23.5l282-164q-2-6-3-13.5t-1-14.5q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35q-23 0-44-8.5T638-672L356-508q2 6 3 13.5t1 14.5q0 7-1 14.5t-3 13.5l282 164q17-15 38-23.5t44-8.5q50 0 85 35t35 85q0 50-35 85t-85 35Zm0-640q17 0 28.5-11.5T760-760q0-17-11.5-28.5T720-800q-17 0-28.5 11.5T680-760q0 17 11.5 28.5T720-720ZM240-440q17 0 28.5-11.5T280-480q0-17-11.5-28.5T240-520q-17 0-28.5 11.5T200-480q0 17 11.5 28.5T240-440Zm480 280q17 0 28.5-11.5T760-200q0-17-11.5-28.5T720-240q-17 0-28.5 11.5T680-200q0 17 11.5 28.5T720-160Zm0-600ZM240-480Zm480 280Z"/>
            </svg>
        </button>
    </div>
    <ul class="members-list list-group">
        <!--Generated members will be appended here-->
    </ul>
    <button class="add-member btn btn-dark">Adicionar membro</button>
    `;
    groupsList.appendChild(group);
}

function addMember (membersList, uniqueIdCounter) {
    const uniqueId = `new-member-name${uniqueIdCounter}`;
    const member = document.createElement("li");
    member.className = "member container-fluid list-group-item list-group-item-dark p-4 rounded";
    member.innerHTML = `
    <form class="new-member container-fluid">
        <div class="row">
            <label class="col-4 col-sm-3 col-md-2" for="${uniqueId}">Nome: </label>
            <input class="col-8 col-sm-9 col-md-6 member-name" required type="text" id="${uniqueId}" placeholder="Nome do membro">
            <div class="col-5 col-md-2 cancel-form-button-container">
                <button class="btn btn-danger cancel-form-button" type="button">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash" viewBox="0 0 16 16">
                        <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6Z"></path>
                        <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1ZM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118ZM2.5 3h11V2h-11v1Z"></path>
                    </svg> Cancelar
                </button>
            </div>
            <div class="col-5 col-md-2 success-form-button-container">
                <button class="btn btn-success success-form-button" type="button">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-check" viewBox="0 0 16 16">
                        <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z"/>
                    </svg> Confirmar
                </button>
            </div>
            <div class="col-12 col-md-2 edit-form-button-container" style="display: none">
                <button class="btn btn-primary edit-form-button" type="button">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil" viewBox="0 0 16 16">
                        <path d="M11.293 0.293a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-9 9-3 1 1-3 9-9zM12 2l2 2-9 9-1 3 3-1 9-9 2-2v-2h-2z"></path>
                    </svg> Editar
                </button>
            </div>
        </div>
    </form>
    `;
    membersList.appendChild(member);
}

function confirmMember (formButton) {
    const groupInput = formButton.closest(".group").querySelector(".group-title");
    const groupName = groupInput.value.trim();
    const memberInput = formButton.closest(".new-member").querySelector(".member-name");
    const memberName = memberInput.value.trim();
    
    if (!groupName) {
        alert("You must enter a group name before adding a member.");
        groupInput.style.border = "2px solid red";
    }
    else if (!memberName) {
        alert("You must enter a member name before saving.");
        memberInput.style.border = "2px solid red";
    }
    else {
        groupInput.style.border = "none";
        memberInput.style.border = "none";
        memberInput.setAttribute("disabled", "true");

        memberInput.classList.remove("col-md-6");
        memberInput.classList.add("col-md-8");

        const newMemberForm = formButton.closest(".new-member");
        newMemberForm.querySelector(".cancel-form-button-container").classList.add("d-none");
        newMemberForm.querySelector(".success-form-button-container").classList.add("d-none");
        newMemberForm.querySelector(".edit-form-button-container").classList.remove("d-none");
    }
}

function editMember (formButton) {
    const newMemberForm = formButton.closest(".new-member");
    const memberInput = newMemberForm.querySelector(".member-name");
    memberInput.removeAttribute("disabled");

    memberInput.classList.remove("col-md-8");
    memberInput.classList.add("col-md-6");

    newMemberForm.querySelector(".cancel-form-button-container").classList.remove("d-none");
    newMemberForm.querySelector(".success-form-button-container").classList.remove("d-none");
    newMemberForm.querySelector(".edit-form-button-container").classList.add("d-none");
}

function generateShareLink() {
    const shareLinkInput = document.getElementById("shareLink");
    const viewMode = document.getElementById("viewMode").checked;

    //Implement logic to generate a unique shareable link and store the access mode (view/edit) on the server.

    // const shareLink = `https://example.com/${generateRandomString()}`;

    shareLinkInput.value = shareLink;
}

function generateRandomString() {
    return Math.random().toString(36).substring(7);
}

//MENU CONTA
function menuToggle() {
    const toggleMenu = document.getElementById("account-menu");
    toggleMenu.classList.toggle("active");
}
//MENU CONTA

document.addEventListener("DOMContentLoaded", () => {
    const groupsList = document.getElementById("groups-list");

    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
        const userId = parseInt(loggedInUser, 10);
        fetchUser(userId).then((data) => {
            user = data;
            //document.title = `Bora Rachar - Grupos de ${user.name}`;
        });

        fetchPageState(userId).then((data) => {
            pageState = atob(data);
            groupsList.innerHTML = pageState;
        });
    } else {
        console.error('No user data found.');
    }

    let uniqueIdCounter = 0;

    document.getElementById("create-group-button").addEventListener("click", () => {
        createGroup(groupsList);
        groups.push(document.querySelector("#groups-list .group:last-child"));
    });

    document.getElementById("account-button").addEventListener("click", () => {
        menuToggle();
    });

    document.addEventListener("click", (event) => {
        if (event.target.classList.contains("add-member")) {
            const membersList = event.target.previousElementSibling;
            addMember(membersList, uniqueIdCounter);
            uniqueIdCounter++;
        }

        else if (event.target.classList.contains("cancel-form-button")) {
            const member = event.target.closest(".member");
            if (member) {
                member.remove();
            }
        }

        else if (event.target.classList.contains("success-form-button")) {
            const formButton = event.target;
            confirmMember(formButton);
        }

        else if (event.target.classList.contains("edit-form-button")) {
            const formButton = event.target;
            editMember(formButton);
        }
    });
});

window.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
        handlePageChange();
    }
});

window.addEventListener("beforeunload", () => {
    handlePageChange();
});