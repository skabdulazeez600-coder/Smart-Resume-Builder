const API_BASE_URL = "http://localhost:5000/api";
const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "login.html";
}

const welcomeUser = document.getElementById("welcomeUser");
const resumeList = document.getElementById("resumeList");
const message = document.getElementById("message");

const user = JSON.parse(localStorage.getItem("user") || "{}");
welcomeUser.textContent = user.name ? `Hi, ${user.name}` : "";

document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "login.html";
});

async function loadResumes() {
    try {
        const response = await fetch(`${API_BASE_URL}/resumes`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to load resumes.");
        }

        if (!data.resumes.length) {
            resumeList.innerHTML = `
                <div class="resume-card">
                    <h3>No resumes yet</h3>
                    <p>Create your first resume to see it here.</p>
                    <a class="btn btn-primary" href="builder.html">Create Resume</a>
                </div>
            `;
            return;
        }

        resumeList.innerHTML = data.resumes.map((resume) => `
            <div class="resume-card">
                <h3>${escapeHtml(resume.title)}</h3>
                <p>Last updated: ${new Date(resume.updated_at).toLocaleString()}</p>
                <div class="card-actions">
                    <a class="btn btn-primary" href="builder.html?id=${resume.id}">Edit</a>
                    <button class="btn btn-secondary" onclick="deleteResume(${resume.id})">Delete</button>
                </div>
            </div>
        `).join("");
    } catch (error) {
        message.textContent = error.message;
    }
}

async function deleteResume(id) {
    if (!confirm("Delete this resume?")) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/resumes/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Delete failed.");
        }

        loadResumes();
    } catch (error) {
        message.textContent = error.message;
    }
}

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

loadResumes();
