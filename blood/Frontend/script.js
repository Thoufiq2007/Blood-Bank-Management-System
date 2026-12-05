
const API_URL = "http://localhost:8081/api/donation-camps";

let camps = [];

const form = document.getElementById("campForm");
const modal = document.getElementById("campModal");

async function loadCamps() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load camps");
        }

        camps = await response.json();

        renderCamps();
        updateStats();

    } catch (error) {
        showToast("Cannot connect to server. Check Spring Boot!");
        document.getElementById("campTableBody").innerHTML =
            `<tr><td colspan="7" class="empty">
                Unable to load camps. Check backend connection.
            </td></tr>`;
    }
}

function renderCamps() {
    const tbody = document.getElementById("campTableBody");
    const search = document.getElementById("searchInput").value.toLowerCase();

    const filtered = camps.filter(camp =>
        (camp.campName || "").toLowerCase().includes(search) ||
        (camp.city || "").toLowerCase().includes(search) ||
        (camp.organizerName || "").toLowerCase().includes(search)
    );

    if (filtered.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="empty">
                    <i class="fas fa-folder-open"></i>
                    <br><br>No donation camps found.
                </td>
            </tr>`;
        return;
    }

    tbody.innerHTML = filtered.map(camp => {
        const date = new Date(camp.campDate + "T00:00:00");
        const formattedDate = date.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

        const status = camp.campDate >= getToday()
            ? "upcoming"
            : "completed";

        return `
            <tr>
                <td>
                    <strong>${escapeHTML(camp.campName)}</strong>
                    <span class="camp-id">ID: ${camp.campId}</span>
                </td>

                <td>${escapeHTML(camp.organizerName)}</td>

                <td>${escapeHTML(camp.venue)}, ${escapeHTML(camp.city)}</td>

                <td>
                    ${formattedDate}
                    <br><br>
                    <span class="status ${status}">
                        ${status === "upcoming" ? "Upcoming" : "Completed"}
                    </span>
                </td>

                <td><strong>${camp.expectedDonors}</strong></td>

                <td>${escapeHTML(camp.contactNumber)}</td>

                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit-btn"
                            onclick="editCamp(${camp.campId})"
                            title="Edit">
                            <i class="fas fa-pen"></i>
                        </button>

                        <button class="action-btn delete-btn"
                            onclick="deleteCamp(${camp.campId})"
                            title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join("");
}

function updateStats() {
    const today = getToday();

    document.getElementById("totalCamps").textContent = camps.length;

    const donors = camps.reduce((total, camp) =>
        total + Number(camp.expectedDonors || 0), 0);

    document.getElementById("totalDonors").textContent = donors;

    const upcoming = camps.filter(camp =>
        camp.campDate >= today
    ).length;

    document.getElementById("upcomingCamps").textContent = upcoming;
}

function getToday() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function openForm() {
    form.reset();

    document.getElementById("campId").value = "";
    document.getElementById("modalTitle").textContent = "Add New Camp";
    document.getElementById("saveBtn").innerHTML =
        '<i class="fas fa-check"></i> Save Camp';

    document.getElementById("campDate").min = getToday();

    modal.classList.add("show");
}

function closeForm() {
    modal.classList.remove("show");
}

function editCamp(id) {
    const camp = camps.find(item => item.campId === id);

    if (!camp) {
        showToast("Camp not found!");
        return;
    }

    document.getElementById("campId").value = camp.campId;
    document.getElementById("campName").value = camp.campName;
    document.getElementById("organizerName").value = camp.organizerName;
    document.getElementById("venue").value = camp.venue;
    document.getElementById("city").value = camp.city;
    document.getElementById("campDate").value = camp.campDate;
    document.getElementById("campDate").min = "";
    document.getElementById("contactNumber").value = camp.contactNumber;
    document.getElementById("expectedDonors").value = camp.expectedDonors;

    document.getElementById("modalTitle").textContent = "Update Camp";
    document.getElementById("saveBtn").innerHTML =
        '<i class="fas fa-save"></i> Update Camp';

    modal.classList.add("show");
}

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("campId").value;

    const camp = {
        campName: document.getElementById("campName").value.trim(),
        organizerName: document.getElementById("organizerName").value.trim(),
        venue: document.getElementById("venue").value.trim(),
        city: document.getElementById("city").value.trim(),
        campDate: document.getElementById("campDate").value,
        contactNumber: document.getElementById("contactNumber").value.trim(),
        expectedDonors: Number(document.getElementById("expectedDonors").value)
    };

    if (Object.values(camp).some(value => value === "" || value === null) ||
        camp.expectedDonors < 1) {
        showToast("Please enter valid details!");
        return;
    }

    const url = id ? `${API_URL}/${id}` : API_URL;
    const method = id ? "PUT" : "POST";

    const saveBtn = document.getElementById("saveBtn");
    saveBtn.disabled = true;
    saveBtn.textContent = "Saving...";

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(camp)
        });

        if (!response.ok) {
            throw new Error("Failed to save camp");
        }

        closeForm();
        await loadCamps();

        showToast(id ? "Camp updated successfully!" :
            "Camp added successfully!");

    } catch (error) {
        showToast("Unable to save camp. Check backend!");
    } finally {
        saveBtn.disabled = false;
        saveBtn.innerHTML = id
            ? '<i class="fas fa-save"></i> Update Camp'
            : '<i class="fas fa-check"></i> Save Camp';
    }
});

async function deleteCamp(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this donation camp?"
    );

    if (!confirmDelete) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        await loadCamps();
        showToast("Camp deleted successfully!");

    } catch (error) {
        showToast("Unable to delete camp!");
    }
}

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        closeForm();
    }
});

loadCamps();
