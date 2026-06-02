function openAdoptForm(petName) {
    document.getElementById("ar-petName").value = petName;
    document.getElementById("ar-userName").value = "";
    document.getElementById("ar-message").value = "";
    document.getElementById("ar-editId").value = "";
    document.getElementById("ar-modal-title").textContent = "Adopt " + petName + " 🐾";
    document.getElementById("ar-modal").classList.remove("hidden");
}

function closeModal() {
    document.getElementById("ar-modal").classList.add("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
    const requests = JSON.parse(localStorage.getItem("adoptionRequests")) || [];
    const crudBtn = document.getElementById("crud-btn");
    if (requests.length > 0 && crudBtn) {
        crudBtn.classList.remove("hidden");
    }

    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('flex');
    });

    const modal = document.getElementById("ar-modal");
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target.id === "ar-modal") closeModal();
        });
    }

    const form = document.getElementById("ar-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("ar-userName").value.trim();
            const nameRegex = /^[a-zA-Z\s]+$/;
            if (!nameRegex.test(name)) {
                alert("Please enter a valid name (letters and spaces only).");
                return;
            }
            requests.push({
                id:          Date.now(),
                userName:    document.getElementById("ar-userName").value.trim(),
                petName:     document.getElementById("ar-petName").value.trim(),
                message:     document.getElementById("ar-message").value.trim(),
                requestDate: new Date().toLocaleDateString("en-GB")
            });
            localStorage.setItem("adoptionRequests", JSON.stringify(requests));
            if (crudBtn) crudBtn.classList.remove("hidden");
            closeModal();
            alert("Request submitted successfully! 🐾");
        });
    }
});