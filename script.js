// The data: add, remove or rename skills here and the page updates itself
const skills = [
  { category: "Programming", items: ["Python", "C++", "JavaScript", "HTML & CSS"] },
  { category: "Electronics", items: ["Arduino", "ESP8266", "Circuit design", "Tinkercad"] },
  { category: "Tools", items: ["Git & GitHub", "VS Code", "Excel", "Figma"] },
  { category: "Soft skills", items: ["Teamwork", "Problem solving", "Presenting"] }
];

// Build the HTML from the data
function renderSkills() {
  const container = document.getElementById("skills-list");

  skills.forEach((group) => {
    const heading = document.createElement("h3");
    heading.textContent = group.category;

    const list = document.createElement("ul");
    list.className = "skill-list";

    group.items.forEach((name) => {
      const li = document.createElement("li");
      li.textContent = name;
      list.appendChild(li);
    });

    container.append(heading, list);
  });
}

renderSkills();