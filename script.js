
const projects = [
    {
        title: "Responsive Website Design",
        description: "A modern responsive website.",
        category: "Web Design",
        imageURL: "images/Project.jpg",
        link: "#contact"
    },
    {
        title: "To Do List Application",
        description: "An application to manage daily tasks.",
        category: "JavaScript",
        imageURL: "images/To-Do.png",
        link: "#contact"
    },
    {
        title: "Personal Portfolio",
        description: "A portfolio website showcasing my skills.",
        category: "Web Development",
        imageURL: "images/Portfolio.jpeg",
        link: "#contact"
    },
    {
        title: "Calculator Application",
        description: "A simple calculator built with JavaScript.",
        category: "JavaScript",
        imageURL: "images/Calculator.png",
        link: "#contact"
    }
];
const projectContainer = document.querySelector("#project-container");

function displayProjects(projectList) {

    // Clear previous project cards
    projectContainer.innerHTML = "";

    // Check if there are no projects
    if (projectList.length === 0) {
        projectContainer.innerHTML = "<p>No projects found.</p>";
        return;
    }

    // Loop through every project
    projectList.forEach(function(project) {

        // Create a new article element
        const card = document.createElement("article");

        // Add CSS class
        card.classList.add("project-card");

        // Add project information
        card.innerHTML = `
            <div class="card-image">
                <img src="${project.imageURL}" alt="${project.title}">

                <span class="category-badge">
                    ${project.category}
                </span>
            </div>

            <div class="card-content">
                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <a href="${project.link}" class="project-button">
                    View Project
                </a>
            </div>
        `;

        // Insert card into HTML container
        projectContainer.appendChild(card);

    });
}
displayProjects(projects);
const searchInput = document.querySelector("#search-input");
searchInput.addEventListener("input", function() {

    // Get the search text
    const searchValue = searchInput.value.toLowerCase().trim();

    // Filter projects
    const filteredProjects = projects.filter(function(project) {

        return (
            project.title.toLowerCase().includes(searchValue) ||
            project.description.toLowerCase().includes(searchValue) ||
            project.category.toLowerCase().includes(searchValue)
        );

    });

    // Debugging information
    console.log("Search value:", searchValue);
    console.log("Filtered projects:", filteredProjects);

    // Display matching projects
    displayProjects(filteredProjects);

});