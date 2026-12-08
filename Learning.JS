const project = {
    Title:"",
    Category:"",
    Progress: 0,
    Completed: false,
    Update: function(p){
        saveProjects(this, p);
        this.Progress = p;
        this.Completed = p === 100;
    }
}

const HTMLPractice = Object.create(project);
HTMLPractice.Title = "HTML Practice";
HTMLPractice.Category = "Software";
HTMLPractice.Progress = 100;
HTMLPractice.Completed = true;
const WinterJourney = Object.create(project);
WinterJourney.Title = "Winter Journey";
WinterJourney.Category = "Game";
WinterJourney.Progress = 40;
WinterJourney.Completed = false;
const PersonalWebsite = Object.create(project);
PersonalWebsite.Title = "Personal Website";
PersonalWebsite.Category = "Software";
PersonalWebsite.Progress = 75;
PersonalWebsite.Completed = false;

const Projects = [HTMLPractice, WinterJourney, PersonalWebsite];


function displayProjects(Projects) {
    Projects.forEach((Project) =>{

        if(Project.Completed === true){
            console.log(Project.Title + ", Category: " + Project.Category + ", Progress: " + Project.Progress + "%" + " - " + "Project Completed!");
        }
        else{
        console.log(Project.Title + ", Category: " + Project.Category + ", Progress: " + Project.Progress + "%");
        }
    })
}

function ShowUnfinishedProjects(Projects){
    const newProjects = Projects.filter((Project) =>(Project.Completed == false))
    newProjects.forEach((newProject) => {
        console.log(newProject.Title + ", Category: " + newProject.Category + ", Progress: " + newProject.Progress + "%");
    })
}
function ShowCompletedProjects(Projects){
    for (let p of Projects){
        if(p.Completed === true){
            console.log(p.Title +": " + p.Progress + "%" + " - " + "Project Completed!");
        }
    }
}

function updateProgress(Name,Progress){
    let p = Projects.find((Project) => Name === Project.Title)
    if (!p) {
        console.log("There is no project named "+ Name )
        return;
    }
    if (!Number.isInteger(Progress)) return;
    if (Progress < 0 || Progress > 100) {
        console.log(Name + " project did'nt update due to wrong value of progress precentage: " + Progress + ". Please try different value between 0-100.")
        return;
    }
    p.Update(Progress);
    return p;
}

function projectsTitles(Projects){
    const titles = Projects.map((Project)=>{
        return Project.Title;
    })
    console.log(titles)
}


function saveProjects(updatedProject, progress) {
    const changes = Projects.map((project) => ({
        Title: project.Title,
        Progress: project === updatedProject ? progress : project.Progress
    }));
    localStorage.setItem("MyLocalStorage", JSON.stringify(changes));
}

function loadProjects() {
    try {
        const saved = JSON.parse(localStorage.getItem("MyLocalStorage"));
        if (!Array.isArray(saved)) return;

        for (const project of Projects) {
            const value = saved.find((entry) => entry?.Title === project.Title)?.Progress;
            // Older versions could save a percentage as text.
            const progress = typeof value === "string" && /^[0-9]{1,3}$/.test(value)
                ? Number(value)
                : value;
            if (!Number.isInteger(progress) || progress < 0 || progress > 100) continue;
            project.Progress = progress;
            project.Completed = progress === 100;
        }
    } catch {
        // Keep the sample values if browser storage cannot be read.
    }
}

const container = document.querySelector("#projects");
const button = document.createElement("button");
button.textContent ="Display/Hide Projects";
container.append(button);

function createDivs(parent){
    Projects.forEach((project)=>{
        const newDiv = document.createElement("div");
        newDiv.classList.add("project-card");
        const title = document.createElement("h3")
        const category= document.createElement("p")
        const progress = document.createElement("p")
        const completed = document.createElement("p")
        completed.classList.add("project-status");
        completed.textContent = "Completed!";
        completed.hidden = !project.Completed;
        const id = `project-${Projects.indexOf(project)}`;
        newDiv.id = id;
        progress.classList.add("project-progress");
        if(project.Completed){
            newDiv.classList.add("completed");
        }
        title.textContent = project.Title + " - " ;
        category.textContent = project.Category + " ";
        progress.textContent = project.Progress + "% ";
        newDiv.append(title);
        newDiv.append(category);
        newDiv.append(progress);
        newDiv.append(completed);
        parent.append(newDiv);
        button.addEventListener("click", () =>{
            newDiv.classList.toggle("hidden");
        })
    })
}

function submitProgress(){
    const titleSelect = document.getElementById("projects-select");
    const input = document.getElementById("progress");
    const form = document.getElementById("update-project-form");
    const status = document.getElementById("save-status");
    form.addEventListener("submit", (event) =>{
        event.preventDefault();
        const userValue = input.valueAsNumber;
        status.textContent = "";
        let updatedProject;
        try {
            updatedProject = updateProgress(titleSelect.value, userValue);
        } catch {
            status.textContent = "Progress could not be saved. Check whether this browser allows site storage.";
            return;
        }
        if (!updatedProject) {
            status.textContent = "Choose a project and enter a whole number from 0 to 100.";
            return;
        }
        const id = `project-${Projects.indexOf(updatedProject)}`;
        const card = document.getElementById(id);
        card.querySelector(".project-progress").textContent = `${updatedProject.Progress}%`;
        card.classList.toggle("completed", updatedProject.Completed);
        card.querySelector(".project-status").hidden = !updatedProject.Completed;
        status.textContent = "Progress saved.";
    })

}

submitProgress();

loadProjects();
createDivs(container);
