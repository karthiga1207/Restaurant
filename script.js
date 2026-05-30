function showSection(sectionId){

    let sections = document.querySelectorAll(".page");

    sections.forEach(section => {
        section.classList.remove("active");
    });

    document.getElementById(sectionId)
    .classList.add("active");
}