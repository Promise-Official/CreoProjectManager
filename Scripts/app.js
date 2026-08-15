// I hate JavaScript :,)


// PROJECT DATA

const savedProjects = localStorage.getItem("projects");

const projects = savedProjects ? JSON.parse(savedProjects) : [];

console.log(projects);


// PROGRESS

function getProgress(project) {
    let totalTasks = 0;
    let completedTasks = 0;

    for (const group of project.groups) {
        for (const task of group.tasks) {
            totalTasks++;

            if (task.completed) {
                completedTasks++;
            }
        }
    }

    if (totalTasks === 0) {
        return 0;
    }

    return Math.round((completedTasks / totalTasks) * 100);
}


// CREATE PROJECT

const saveProjectButton = document.querySelector("#save");

if (saveProjectButton) {
    saveProjectButton.addEventListener("click", function() {

        const name = document.querySelector("#projname").value;
        const type = document.querySelector("#projtype").value;
        const status = document.querySelector("#projstatus").value;

        const newProject = {
            id: crypto.randomUUID(),
            name: name,
            type: type,
            status: status,
            groups: []
        };

        projects.push(newProject);

        localStorage.setItem("projects", JSON.stringify(projects));

        console.log(projects);
    });
}


// HOME PAGE

const projectList = document.querySelector("#project_cards");

function displayProjects() {

    projectList.innerHTML = "";

    for (const project of projects) {

        const card = document.createElement("div");

        card.classList.add("project-card");

        card.addEventListener("click", function() {
            window.location.href = `projectpage.html?id=${project.id}`;
        });

        card.innerHTML = `
            <h2>${project.name}</h2>
            <p>${project.type}</p>
            <p>${project.status}</p>
            <p>${getProgress(project)}%</p>
        `;

        projectList.appendChild(card);
    }
}

if (projectList) {
    displayProjects();
}


// PROJECT PAGE

const params = new URLSearchParams(window.location.search);
const projectId = params.get("id");

const project = projects.find(function(project) {
    return project.id === projectId;
});

if (project) {
    console.log("Current project:", project);
}

const projectContent = document.querySelector("#project-content");

if (projectContent && project) {

    projectContent.innerHTML = `
        <h1>${project.name}</h1>
        <p>${project.type}</p>
        <p>${project.status}</p>
        <p>Progress: ${getProgress(project)}%</p>
    `;

}

if (projectContent && project) {

    projectContent.innerHTML = `
        <h1>${project.name}</h1>
        <p>${project.type}</p>
        <p>${project.status}</p>
        <p>Progress: ${getProgress(project)}%</p>
    `;

} else if (projectContent) {

    projectContent.innerHTML = `
        <p>Project not found.</p>
    `;

}