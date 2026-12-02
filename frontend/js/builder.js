const API_BASE_URL = "http://localhost:5000/api";
const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "login.html";
}

const params = new URLSearchParams(window.location.search);
const resumeId = params.get("id");

const form = document.getElementById("resumeForm");
const preview = document.getElementById("resumePreview");

const sectionDefinitions = {
    education: {
        container: "educationList",
        fields: [
            ["degree", "Degree / Course"],
            ["institution", "Institution"],
            ["year", "Year"],
            ["grade", "CGPA / Percentage"]
        ]
    },
    experience: {
        container: "experienceList",
        fields: [
            ["role", "Job Title / Role"],
            ["company", "Company"],
            ["duration", "Duration"],
            ["description", "Description"]
        ]
    },
    projects: {
        container: "projectList",
        fields: [
            ["name", "Project Name"],
            ["description", "Description"],
            ["technologies", "Technologies Used"],
            ["github", "GitHub Link"],
            ["live", "Live Demo Link"]
        ]
    },
    certifications: {
        container: "certificationList",
        fields: [
            ["name", "Certification Name"],
            ["issuer", "Issuing Organization"],
            ["year", "Year"],
            ["link", "Credential Link"]
        ]
    },
    achievements: {
        container: "achievementList",
        fields: [
            ["title", "Achievement / Award"],
            ["organization", "Organization"],
            ["year", "Year"],
            ["description", "Description"]
        ]
    },
    workshops: {
        container: "workshopList",
        fields: [
            ["title", "Workshop Name"],
            ["organization", "Organization"],
            ["year", "Year"],
            ["description", "Description"]
        ]
    },
    languages: {
        container: "languageList",
        fields: [
            ["language", "Language"],
            ["level", "Proficiency"]
        ]
    },
    volunteer: {
        container: "volunteerList",
        fields: [
            ["role", "Role"],
            ["organization", "Organization"],
            ["duration", "Duration"],
            ["description", "Description"]
        ]
    },
    publications: {
        container: "publicationList",
        fields: [
            ["title", "Publication Title"],
            ["publisher", "Publisher / Journal"],
            ["year", "Year"],
            ["link", "Publication Link"]
        ]
    },
    references: {
        container: "referenceList",
        fields: [
            ["name", "Reference Name"],
            ["role", "Designation"],
            ["organization", "Organization"],
            ["contact", "Contact"]
        ]
    }
};

document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "login.html";
});

document.querySelectorAll(".add-btn").forEach((button) => {
    button.addEventListener("click", () => {
        addDynamicItem(button.dataset.section);
        updatePreview();
    });
});

function addDynamicItem(section, values = {}) {
    const definition = sectionDefinitions[section];
    const container = document.getElementById(definition.container);

    const wrapper = document.createElement("div");
    wrapper.className = "dynamic-item";

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-item";
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", () => {
        wrapper.remove();
        updatePreview();
    });

    wrapper.appendChild(removeButton);

    definition.fields.forEach(([key, label]) => {
        const fieldLabel = document.createElement("label");
        fieldLabel.textContent = label;

        let input;

        if (key === "description") {
            input = document.createElement("textarea");
            input.rows = 3;
        } else {
            input = document.createElement("input");
            input.type = key === "github" || key === "live" || key === "link" ? "url" : "text";
        }

        input.dataset.key = key;
        input.value = values[key] || "";
        input.addEventListener("input", updatePreview);

        fieldLabel.appendChild(input);
        wrapper.appendChild(fieldLabel);
    });

    container.appendChild(wrapper);
}

function getDynamicItems(section) {
    const definition = sectionDefinitions[section];
    const container = document.getElementById(definition.container);

    return [...container.querySelectorAll(".dynamic-item")].map((item) => {
        const object = {};

        item.querySelectorAll("[data-key]").forEach((field) => {
            object[field.dataset.key] = field.value.trim();
        });

        return object;
    });
}

function collectData() {
    const data = {
        personal: {
            fullName: document.getElementById("fullName").value.trim(),
            professionalTitle: document.getElementById("professionalTitle").value.trim(),
            email: document.getElementById("resumeEmail").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            location: document.getElementById("location").value.trim(),
            photo: document.getElementById("photo").value.trim(),
            linkedin: document.getElementById("linkedin").value.trim(),
            github: document.getElementById("github").value.trim(),
            portfolio: document.getElementById("portfolio").value.trim()
        },
        objective: document.getElementById("objective").value.trim(),
        summary: document.getElementById("summary").value.trim(),
        education: getDynamicItems("education"),
        technicalSkills: document.getElementById("technicalSkills").value.trim(),
        softSkills: document.getElementById("softSkills").value.trim(),
        experience: getDynamicItems("experience"),
        projects: getDynamicItems("projects"),
        certifications: getDynamicItems("certifications"),
        achievements: getDynamicItems("achievements"),
        workshops: getDynamicItems("workshops"),
        languages: getDynamicItems("languages"),
        hobbies: document.getElementById("hobbies").value.trim(),
        volunteer: getDynamicItems("volunteer"),
        publications: getDynamicItems("publications"),
        references: getDynamicItems("references"),
        design: {
            template: document.getElementById("template").value,
            themeColor: document.getElementById("themeColor").value,
            font: document.getElementById("font").value
        }
    };

    return data;
}

function fillSimpleFields(data) {
    const personal = data.personal || {};

    const map = {
        fullName: personal.fullName,
        professionalTitle: personal.professionalTitle,
        resumeEmail: personal.email,
        phone: personal.phone,
        location: personal.location,
        photo: personal.photo,
        linkedin: personal.linkedin,
        github: personal.github,
        portfolio: personal.portfolio,
        objective: data.objective,
        summary: data.summary,
        technicalSkills: data.technicalSkills,
        softSkills: data.softSkills,
        hobbies: data.hobbies
    };

    Object.entries(map).forEach(([id, value]) => {
        if (value !== undefined && document.getElementById(id)) {
            document.getElementById(id).value = value || "";
        }
    });

    if (data.design) {
        document.getElementById("template").value = data.design.template || "classic";
        document.getElementById("themeColor").value = data.design.themeColor || "#2563eb";
        document.getElementById("font").value = data.design.font || "Arial";
    }
}

function loadDynamicFields(data) {
    Object.keys(sectionDefinitions).forEach((section) => {
        const container = document.getElementById(sectionDefinitions[section].container);
        container.innerHTML = "";

        const items = Array.isArray(data[section]) ? data[section] : [];

        items.forEach((item) => addDynamicItem(section, item));

        if (!items.length) {
            addDynamicItem(section);
        }
    });
}

function escapeHtml(value) {
    return String(value || "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function renderText(text) {
    return escapeHtml(text).replaceAll("\n", "<br>");
}

function renderEntries(entries, title, fields) {
    if (!entries || !entries.some((item) => Object.values(item).some(Boolean))) {
        return "";
    }

    const content = entries.map((item) => {
        const heading = fields[0] ? item[fields[0]] : "";
        const second = fields[1] ? item[fields[1]] : "";
        const third = fields[2] ? item[fields[2]] : "";

        let html = `<div class="resume-entry">`;

        if (heading) {
            html += `<strong>${escapeHtml(heading)}</strong>`;
        }

        if (second || third) {
            html += `<div class="muted">${escapeHtml([second, third].filter(Boolean).join(" • "))}</div>`;
        }

        const description = item.description;
        if (description) {
            html += `<p>${renderText(description)}</p>`;
        }

        const links = [item.github, item.live, item.link].filter(Boolean);
        if (links.length) {
            html += `<div class="muted">${links.map(escapeHtml).join(" • ")}</div>`;
        }

        html += `</div>`;
        return html;
    }).join("");

    return `<section class="resume-section"><h3>${escapeHtml(title)}</h3>${content}</section>`;
}

function updatePreview() {
    const data = collectData();
    const p = data.personal;
    const color = data.design.themeColor;
    const font = data.design.font;

    preview.style.setProperty("--resume-color", color);
    preview.style.fontFamily = font;

    let html = `
        <header class="resume-header">
            <h1>${escapeHtml(p.fullName || "Your Name")}</h1>
            <h2>${escapeHtml(p.professionalTitle || "Professional Title")}</h2>
            <div class="contact-line">
                ${escapeHtml([p.email, p.phone, p.location].filter(Boolean).join(" | "))}
                ${p.linkedin || p.github || p.portfolio ? "<br>" : ""}
                ${escapeHtml([p.linkedin, p.github, p.portfolio].filter(Boolean).join(" | "))}
            </div>
        </header>
    `;

    if (data.objective) {
        html += `
            <section class="resume-section">
                <h3>Career Objective</h3>
                <p>${renderText(data.objective)}</p>
            </section>
        `;
    }

    if (data.summary) {
        html += `
            <section class="resume-section">
                <h3>Professional Summary</h3>
                <p>${renderText(data.summary)}</p>
            </section>
        `;
    }

    html += renderEntries(data.education, "Education", ["degree", "institution", "year", "grade"]);
    html += renderEntries(data.experience, "Experience", ["role", "company", "duration"]);
    html += renderEntries(data.projects, "Projects", ["name", "technologies"]);
    html += renderEntries(data.certifications, "Certifications", ["name", "issuer", "year"]);
    html += renderEntries(data.achievements, "Achievements & Awards", ["title", "organization", "year"]);
    html += renderEntries(data.workshops, "Workshops", ["title", "organization", "year"]);
    html += renderEntries(data.volunteer, "Volunteer Experience", ["role", "organization", "duration"]);
    html += renderEntries(data.publications, "Publications", ["title", "publisher", "year"]);
    html += renderEntries(data.references, "References", ["name", "role", "organization"]);

    if (data.technicalSkills || data.softSkills) {
        html += `
            <section class="resume-section">
                <h3>Skills</h3>
                ${data.technicalSkills ? `<p><strong>Technical:</strong> ${renderText(data.technicalSkills)}</p>` : ""}
                ${data.softSkills ? `<p><strong>Soft Skills:</strong> ${renderText(data.softSkills)}</p>` : ""}
            </section>
        `;
    }

    if (data.languages && data.languages.some((item) => item.language)) {
        html += `
            <section class="resume-section">
                <h3>Languages</h3>
                <ul>
                    ${data.languages
                        .filter((item) => item.language)
                        .map((item) => `<li>${escapeHtml(item.language)}${item.level ? ` — ${escapeHtml(item.level)}` : ""}</li>`)
                        .join("")}
                </ul>
            </section>
        `;
    }

    if (data.hobbies) {
        html += `
            <section class="resume-section">
                <h3>Hobbies & Interests</h3>
                <p>${renderText(data.hobbies)}</p>
            </section>
        `;
    }

    preview.innerHTML = html;
}

async function loadResume() {
    if (!resumeId) {
        loadDynamicFields({});
        updatePreview();
        return;
    }

    document.getElementById("pageTitle").textContent = "Edit Resume";

    const response = await fetch(`${API_BASE_URL}/resumes/${resumeId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const result = await response.json();

    if (!response.ok) {
        alert(result.message || "Unable to load resume.");
        return;
    }

    document.getElementById("resumeTitle").value = result.resume.title || "My Resume";

    fillSimpleFields(result.resume.data || {});
    loadDynamicFields(result.resume.data || {});
    updatePreview();
}

document.querySelectorAll("input, textarea, select").forEach((element) => {
    element.addEventListener("input", updatePreview);
    element.addEventListener("change", updatePreview);
});

document.getElementById("saveResumeBtn").addEventListener("click", async () => {
    const title = document.getElementById("resumeTitle").value.trim() || "My Resume";
    const data = collectData();

    const method = resumeId ? "PUT" : "POST";
    const url = resumeId
        ? `${API_BASE_URL}/resumes/${resumeId}`
        : `${API_BASE_URL}/resumes`;

    try {
        const response = await fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                title,
                data
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to save resume.");
        }

        alert("Resume saved successfully.");
        window.location.href = "dashboard.html";
    } catch (error) {
        alert(error.message);
    }
});

document.getElementById("printBtn").addEventListener("click", () => {
    window.print();
});

loadResume();
