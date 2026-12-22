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

let selectedColor = null;

// TASK CREATION

let taskGroups = [];
let selectedGroup = null;

const addGroupButton = document.querySelector("#add_group");
const taskGroupContainer = document.querySelector("#task_groups");

if (addGroupButton && taskGroupContainer) {
    addGroupButton.addEventListener("click", function() {

        const groupName = prompt("What would you like to name this subsection?");

        if (groupName === null || groupName.trim() === "") {
            return;
        }

        const newGroup = {
            id: crypto.randomUUID(),
            name: groupName.trim(),
            tasks: []
        };

        taskGroups.push(newGroup);

        selectedGroup = newGroup.id;

        const groupDisplay = document.createElement("div");
        groupDisplay.classList.add("task-group");
        groupDisplay.dataset.groupId = newGroup.id;

        groupDisplay.innerHTML = `
            <h3>${newGroup.name}</h3>
            <div class="group-tasks"></div>
        `;

        taskGroupContainer.appendChild(groupDisplay);

    });
}

const addTaskButton = document.querySelector("#add_task");

if (addTaskButton) {
    addTaskButton.addEventListener("click", function() {

        if (selectedGroup === null) {
            alert("Please create a subsection first!");
            return;
        }

        const taskName = prompt("What task would you like to add?");

        if (taskName === null || taskName.trim() === "") {
            return;
        }

        const group = taskGroups.find(function(group) {
            return group.id === selectedGroup;
        });

        const newTask = {
            id: crypto.randomUUID(),
            name: taskName.trim(),
            completed: false
        };

        group.tasks.push(newTask);

        const groupDisplay = taskGroupContainer.querySelector(
            `[data-group-id="${selectedGroup}"] .group-tasks`
        );

        const taskDisplay = document.createElement("p");

        taskDisplay.innerHTML = `
            <input type="checkbox">
            ${newTask.name}
        `;

        groupDisplay.appendChild(taskDisplay);

    });
}

//END TASK CREATION SECT

const saveProjectButton = document.querySelector("#save");

if (saveProjectButton) {
    saveProjectButton.addEventListener("click", function(event) {

        event.preventDefault();

        const name = document.querySelector("#projname").value.trim();
        const type = document.querySelector("#projtype").value;
        const status = document.querySelector("#projstatus").value;

        // Make sure the project has a name
        if (name === "") {
            alert("Please give your project a name!");
            return;
        }

        // Create the project
        const newProject = {
            id: crypto.randomUUID(),
            color: selectedColor,
            name: name,
            type: type,
            status: status,
            groups: taskGroups
        };

        // Add it to our project collection
        projects.push(newProject);

        // Save the collection
        localStorage.setItem("projects", JSON.stringify(projects));

        // Return to the home screen
        window.location.href = "index.html";

    });
}


// COLOR STUFF

const colorButtons = document.querySelectorAll(".color");
const colorDisplay = document.querySelector("#display");

if (colorButtons && colorDisplay) {

    colorButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            selectedColor = button.dataset.color;

            colorDisplay.style.backgroundColor = selectedColor;

        });

    });

}


// HOME PAGE

const projectList = document.querySelector("#project_cards");

function displayProjects() {

    projectList.innerHTML = "";

    for (const project of projects) {

        const card = document.createElement("div");
        card.classList.add("project-card");
        
        const colorStrip = document.createElement("div");
colorStrip.classList.add("project-color");

colorStrip.style.backgroundColor = project.color;

card.appendChild(colorStrip);
        
        if (project.color) {
    card.style.backgroundColor = project.color;
    
    
}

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

