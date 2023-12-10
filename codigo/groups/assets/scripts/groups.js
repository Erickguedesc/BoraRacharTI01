const apiURL = 'https://jsonserver-bora-rachar.juliamedeiros7.repl.co';

let user = [];

async function fetchUser(id) {
    try {
        const response = await fetch(`${apiURL}/users/${id}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching JSON::', error);
    }
}

let memberItems = [];

async function fetchUsers() {
    try {
        const response = await fetch(`${apiURL}/users`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching JSON::', error);
    }
}

let userGroups = [];

async function fetchGroups() {
    try {
        const response = await fetch(`${apiURL}/groups`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching groups JSON:', error);
    }
}

function loadUserGroup (groupsList, group, uniqueMemberIdCounter) {
    createGroup(groupsList, group.id, group.name);
    for (let member of group.members) {
        const membersList = document.getElementById(`group${group.id}`).querySelector(".members-list");
        addMember(membersList, uniqueMemberIdCounter);
        const newMemberForm = document.getElementById(`member${uniqueMemberIdCounter}`).querySelector(".new-member");
        selectMember (member, newMemberForm);
        uniqueMemberIdCounter++;
    }
    return uniqueMemberIdCounter;
}

let groups = [];

function createGroup (groupsList, uniqueGroupIdCounter, groupName) {
    const group = document.createElement("li");
    group.className = "group list-group-item";
    group.id = `group${uniqueGroupIdCounter}`;
    group.innerHTML = `
    <div>
        <input type="text" placeholder="Nome do grupo" value="${groupName}" class="group-title form-control-dark fs-3">
    </div>
    <ul class="members-list list-group w-100">
        <!--Generated members will be appended here-->
    </ul>
    <div class="d-flex justify-content-evenly">
    <button class="access-divisions btn btn-primary">Acessar despesas</button>
        <button class="add-member btn btn-secondary">Adicionar membro</button>
        <button class="save-group btn btn-success">Salvar grupo</button>
    </div>
    `;
    groupsList.appendChild(group);
}

function addMember (membersList, uniqueMemberIdCounter) {
    const member = document.createElement("li");
    member.className = "member container-fluid list-group-item list-group-item-dark p-4 rounded";
    member.id = `member${uniqueMemberIdCounter}`;
    member.innerHTML = `
    <form class="new-member container-fluid">
        <div class="select-member">
            <div class="row">
                <div class="member-options-dropdown dropdown col-6 col col-sm-8 col-md-9">
                    <button class="btn btn-secondary dropdown-toggle w-100" id="member-dropdown-button${uniqueMemberIdCounter}" data-bs-toggle="dropdown" aria-expanded="false">Membros
                        <div class="dropdown-menu dropdown-menu-dark member-options w-100" aria-labelledby="member-dropdown-button${uniqueMemberIdCounter}">
                            <!--Get options from memberData.json-->
                        </div>
                    </button>
                </div>
                <div class="delete-member-button-container col-6 col-sm-4 col-md-3">
                    <button class="btn btn-danger delete-member-button w-100" type="button">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash" viewBox="0 0 16 16">
                            <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6Z"></path>
                            <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1ZM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118ZM2.5 3h11V2h-11v1Z"></path>
                        </svg> Deletar
                    </button>
                </div>
            </div>
        </div>

        <div class="edit-member d-none">
            <div class="row">
                <label class="col-4 col-sm-3 col-md-2" for="new-member-name${uniqueMemberIdCounter}">Nome: </label>
                <input class="col-8 col-sm-9 col-md-8 member-name" disabled type="text" id="new-member-name${uniqueMemberIdCounter}" placeholder="Nome do membro">
                <div class="col-12 col-md-2 edit-member-button-container">
                    <button class="btn btn-primary edit-member-button w-100" type="button">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil" viewBox="0 0 16 16">
                            <path d="M11.293 0.293a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-9 9-3 1 1-3 9-9zM12 2l2 2-9 9-1 3 3-1 9-9 2-2v-2h-2z"></path>
                        </svg> Editar
                    </button>
                </div>
            </div>
        </div>
    </form>
    `;
    membersList.appendChild(member);
}

function loadMemberOptions(member) {
    const memberOptions = member.querySelector(".member-options");
    memberOptions.innerHTML = "";
    const memberNames = member.closest(".members-list").querySelectorAll(".member-name");

    memberItems.forEach(Member => {
        let isMemberNameUsed = false;

        memberNames.forEach(MemberName => {
            if (MemberName.value === Member.name) {
                isMemberNameUsed = true;
            }
        });

        if (!isMemberNameUsed) {
            const memberOption = document.createElement("a");
            memberOption.className = "dropdown-item member-option fs-6";
            memberOption.textContent = Member.name;
            memberOptions.appendChild(memberOption);
        }
    });
}

function selectMember (newMember, newMemberForm) {
    newMemberForm.querySelector(".member-name").value = newMember;

    newMemberForm.querySelector(".select-member").classList.add("d-none");
    newMemberForm.querySelector(".edit-member").classList.remove("d-none");
}

function editMember (newMemberForm) {
    newMemberForm.querySelector(".member-name").value = "";

    newMemberForm.querySelector(".edit-member").classList.add("d-none");
    newMemberForm.querySelector(".select-member").classList.remove("d-none");
}

function menuToggle() {
    const toggleMenu = document.getElementById("account-menu");
    toggleMenu.classList.toggle("active");
}

document.addEventListener("DOMContentLoaded", () => {
    const groupsList = document.getElementById("groups-list");

    let uniqueGroupIdCounter = 1;
    let uniqueMemberIdCounter = 1;

    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
        const userId = parseInt(loggedInUser, 10);
        fetchUser(userId).then((userData) => {
            user = userData;
            document.title = `Grupos de ${user.name} - Bora Rachar`;
            document.getElementById("account-avatar").setAttribute("src", `${user.avatar}`);
            document.getElementById("account-name").textContent = user.name;

            fetchGroups().then((groupsData) => {
                for (let group of groupsData) {
                    if (group.members.includes(user.name)) {
                        uniqueMemberIdCounter = loadUserGroup(groupsList, group, uniqueMemberIdCounter);
                        uniqueGroupIdCounter++;
                    }
                }
            });
        });
    } else {
        console.error('No user data found.');
    }

    fetchUsers().then((data) => {
        memberItems = data;
    });

    document.getElementById("create-group-button").addEventListener("click", () => {
        createGroup(groupsList, uniqueGroupIdCounter, "");
        groups.push(document.querySelector("#groups-list .group:last-child"));
        uniqueGroupIdCounter++;
    });

    document.getElementById("account-button").addEventListener("click", () => {
        menuToggle();
    });

    document.addEventListener("click", (event) => {
        if (event.target.classList.contains("add-member")) {
            const groupInput = event.target.closest(".group").querySelector(".group-title");
            const groupName = groupInput.value.trim();
            
            if (!groupName) {
                alert("You must enter a group name before adding a member.");
                groupInput.style.border = "1px solid red";
            } else {
                groupInput.style.border = "none";
                const membersList = event.target.closest(".group").querySelector(".members-list");
                addMember(membersList, uniqueMemberIdCounter);
                uniqueMemberIdCounter++;                
            }
        }

        else if (event.target.classList.contains("access-divisions")) {
            const groupId = event.target.closest(".group").id.replace('group','');

            fetchGroups().then((groupsData) => {
                let groupFound = false;
                for (let group of groupsData) {
                    if (group.id == groupId) {
                        localStorage.setItem('groupId', groupId);
                        window.location.href = '../divisions/divisions.html';
                        groupFound = true;
                        break;
                    }
                }
                if (!groupFound) {
                    alert("Group wasn't saved to database yet!");
                }
            });
        }

        else if (event.target.classList.contains("save-group")) {
            const groupId = event.target.closest(".group").id.replace('group','');
            const groupInput = event.target.closest(".group").querySelector(".group-title");
            const groupName = groupInput.value.trim();
            const membersNames = Array.from(event.target.closest(".group").querySelectorAll(".edit-member:not(.d-none) .member-name")).map(member => member.value.trim());
            console.log(membersNames);

            if (!groupName) {
                alert("You must at least enter a group name before saving it to the database.");
                groupInput.style.border = "1px solid red";
            } else {
                if (membersNames.length < 2) {
                    alert("You must have at least two members in the group before saving it to the database.");
                } else {
                    fetchGroups().then((groupsData) => {
                        let groupFound = false;
                        for (let group of groupsData) {
                            if (group.id == groupId) {
                                groupFound = true;

                                const updatedGroup = {
                                    members: membersNames,
                                    name: groupName,
                                    id: groupId
                                };

                                fetch(`${apiURL}/groups/${groupId}`, {
                                    method: 'PUT',
                                    headers: {
                                        'Content-Type': 'application/json',
                                    },
                                    body: JSON.stringify(updatedGroup),
                                })
                                .then(response => {
                                    if (!response.ok) {
                                        throw new Error(`HTTP error! Status: ${response.status}`);
                                    }
                                    console.log("Group updated successfully!");
                                })
                                .catch(error => {
                                    console.error("Error updating group:", error);
                                });

                                break;
                            }
                        }
                        if (!groupFound) {
                            const newGroup = {
                                members: membersNames,
                                name: groupName
                            };

                            fetch(`${apiURL}/groups`, {
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/json',
                                },
                                body: JSON.stringify(newGroup),
                            })
                            .then(response => {
                                if (!response.ok) {
                                    throw new Error(`HTTP error! Status: ${response.status}`);
                                }
                                console.log("Group created successfully!");
                            })
                            .catch(error => {
                                console.error("Error creating group:", error);
                            });
                        }
                    });
                }
            }
        }

        else if (event.target.classList.contains("dropdown-toggle")) {
            const member = event.target.closest(".member");
            loadMemberOptions(member);
        }

        else if (event.target.classList.contains("delete-member-button")) {
            const member = event.target.closest(".member");
            if (member) {
                member.remove();
            }
        }

        else if (event.target.classList.contains("member-option")) {
            const formButton = event.target;
            const newMemberForm = formButton.closest(".new-member");
            selectMember(formButton.textContent, newMemberForm);
        }

        else if (event.target.classList.contains("edit-member-button")) {
            const newMemberForm = event.target.closest(".new-member");
            editMember(newMemberForm);
        }
    });
});