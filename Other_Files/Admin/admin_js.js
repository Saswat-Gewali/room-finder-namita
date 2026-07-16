document.addEventListener("DOMContentLoaded", function () {

    // ================= LOGIN =================

    const loginSection = document.getElementById("login-section");
    const dashboardSection = document.getElementById("dashboard-section");
    const loginForm = document.getElementById("login-form");

    if (loginForm) {

        loginForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value.trim();

            if (
                email === "admin@roomfinder.com" &&
                password === "123456789"
            ) {

                loginSection.style.display = "none";
                dashboardSection.style.display = "block";

                loadDashboard();

            } else {

                alert("Invalid Email or Password");

            }

        });

    }

    // ================= LOGOUT =================

    const logoutBtn = document.getElementById("logout-btn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", function () {

            dashboardSection.style.display = "none";
            loginSection.style.display = "flex";
            loginForm.reset();

        });

    }

    // ================= MENU =================

    const menuItems = document.querySelectorAll(".menu-item");
    const pages = document.querySelectorAll(".page");

    menuItems.forEach(item => {

        item.addEventListener("click", function () {

            menuItems.forEach(i => i.classList.remove("active"));

            item.classList.add("active");

            pages.forEach(p => p.classList.remove("active-page"));

            const page = document.getElementById(
                "page-" + item.dataset.page
            );

            if (page) {

                page.classList.add("active-page");

            }

        });

    });

    // ================= DASHBOARD =================

    const tableBody = document.getElementById("pending-table");

    const totalRooms = document.getElementById("totalRooms");
    const pendingRequests = document.getElementById("pendingRequests");
    const activeUsers = document.getElementById("activeUsers");
    const earnings = document.getElementById("earnings");

    function loadDashboard() {

        const properties =
            JSON.parse(localStorage.getItem("properties")) || [];

        tableBody.innerHTML = "";

        totalRooms.textContent = properties.length;

        pendingRequests.textContent = properties.length;

        activeUsers.textContent = properties.length;

        earnings.textContent = "₹0";

        properties.forEach(function (property, index) {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${property.ownerName}</td>
                <td>${property.type}</td>
                <td>${property.date}</td>

                <td>
                    <span class="status-badge pending">
                        Pending
                    </span>
                </td>

                <td>

                    <button
                        class="action-btn btn-approve"
                        data-index="${index}">

                        <i class="fas fa-check"></i>

                    </button>

                    <button
                        class="action-btn btn-reject"
                        data-index="${index}">

                        <i class="fas fa-times"></i>

                    </button>

                </td>
            `;

            tableBody.appendChild(row);

        });

    }

    loadDashboard();

    // ================= APPROVE / REJECT =================

    if (tableBody) {

        tableBody.addEventListener("click", function (e) {

            const button = e.target.closest("button");

            if (!button) return;

            const index = button.dataset.index;

            let properties =
                JSON.parse(localStorage.getItem("properties")) || [];

            properties.splice(index, 1);

            localStorage.setItem(
                "properties",
                JSON.stringify(properties)
            );

            loadDashboard();

        });

    }

});