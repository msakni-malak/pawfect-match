let requests = JSON.parse(localStorage.getItem("adoptionRequests")) || [];
let editingId = null;

function displayRequests() {
    const list = document.getElementById("requestList");
    list.innerHTML = "";

    if (requests.length === 0) {
        list.innerHTML = "<p class='text-center text-[#504e76] text-xl'>No adoption requests yet 🐾</p>";
        return;
    }

    requests.forEach(req => {
        const card = document.createElement("div");
        card.className = "bg-[#a3b565] p-5 rounded flex justify-between items-center";
        card.innerHTML = `
            <div>
                <h3 class="text-white text-xl font-bold">${req.userName}</h3>
                <p class="text-white text-md">🐾 Pet: ${req.petName}</p>
                <p class="text-white text-md">💬 ${req.message || "No message"}</p>
                <p class="text-white text-sm opacity-70">📅 ${req.requestDate}</p>
            </div>
            <div class="flex gap-2">
                <button onclick="openEditModal(${req.id})" class="bg-[#504e76] text-white px-3 py-1 rounded">Edit</button>
                <button onclick="deleteRequest(${req.id})" class="bg-[#f1642e] text-white px-3 py-1 rounded">Delete</button>
            </div>
        `;
        list.appendChild(card);
    });
}

function deleteRequest(id) {
    requests = requests.filter(r => r.id !== id);
    localStorage.setItem("adoptionRequests", JSON.stringify(requests));
    displayRequests();
}

function openEditModal(id) {
    const req = requests.find(r => r.id === id);
    editingId = id;
    document.getElementById("edit-userName").value = req.userName;
    document.getElementById("edit-petName").value = req.petName;
    document.getElementById("edit-message").value = req.message;
    document.getElementById("edit-modal").classList.remove("hidden");
}

function closeEditModal() {
    editingId = null;
    document.getElementById("edit-modal").classList.add("hidden");
}

function saveEdit() {
    const nameRegex = /^[a-zA-Z\s]+$/;
    const newName = document.getElementById("edit-userName").value.trim();
    if (!nameRegex.test(newName)) {
        alert("Please enter a valid name (letters and spaces only).");
        return;
    }
    requests = requests.map(r => {
        if (r.id === editingId) {
            return {
                ...r,
                userName: newName,
                petName: document.getElementById("edit-petName").value.trim(),
                message: document.getElementById("edit-message").value.trim()
            };
        }
        return r;
    });
    localStorage.setItem("adoptionRequests", JSON.stringify(requests));
    closeEditModal();
    displayRequests();
}

displayRequests();