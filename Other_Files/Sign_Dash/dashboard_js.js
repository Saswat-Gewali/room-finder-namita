document.addEventListener("DOMContentLoaded", function () {

  const loginForm = document.getElementById("loginForm");
  const loginSection = document.getElementById("login-section");
  const dashboardSection = document.getElementById("dashboard-section");
  const logoutBtn = document.getElementById("logoutBtn");

  const modal = document.getElementById("editModal");
  const closeModalBtn = document.getElementById("closeEditModal");
  const editForm = document.getElementById("editPropertyForm");

  const editUploadBox = document.getElementById("editUploadBox");
  const editPhotoInput = document.getElementById("editPhotoInput");
  const editImagePreview = document.getElementById("editImagePreview");

  const menuItems = document.querySelectorAll(".menu li[data-section]");
  const pages = document.querySelectorAll(".dashboard-page");

  let currentItem = null;

  /* ================= LOGIN ================= */
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    loginSection.style.display = "none";
    dashboardSection.style.display = "block";
    document.body.style.background = "#f4f6fb";
    setGreeting();
  });

  /* ================= LOGOUT ================= */
  logoutBtn.addEventListener("click", function () {
    dashboardSection.style.display = "none";
    loginSection.style.display = "flex";
    loginForm.reset();
  });

  /* ================= GREETING ================= */
  function setGreeting() {
    const greeting = document.getElementById("greeting");
    const hour = new Date().getHours();

    if (hour < 12) greeting.textContent = "Good Morning 👋";
    else if (hour < 18) greeting.textContent = "Good Afternoon 👋";
    else greeting.textContent = "Good Evening 👋";
  }

  /* ================= SIDEBAR NAV ================= */
  menuItems.forEach(item => {
    item.addEventListener("click", function () {

      menuItems.forEach(i => i.classList.remove("active"));
      pages.forEach(p => p.classList.remove("active-page"));

      this.classList.add("active");
      const target = this.dataset.section;
      document.getElementById("page-" + target).classList.add("active-page");

    });
  });

  /* ================= OPEN EDIT MODAL ================= */
  document.addEventListener("click", function (e) {

    if (e.target.closest(".edit-btn")) {
      currentItem = e.target.closest("li");

      // Demo autofill (replace with Firebase later)
      document.getElementById("editTitle").value = "Modern 2BHK near Zoo Road";
      document.getElementById("editType").value = "single";
      document.getElementById("editRent").value = 8500;
      document.getElementById("editTenants").value = "any";
      document.getElementById("editContact").value = "9876543210";
      document.getElementById("editWhatsapp").value = "9876543210";
      document.getElementById("editAddress").value = "Zoo Road, Guwahati";
      document.getElementById("editMapLink").value = "";
      document.getElementById("editDescription").value = "";

      document.querySelectorAll("#editAmenities input").forEach(cb => cb.checked = false);
      ["Water", "Parking", "WiFi"].forEach(val => {
        const cb = document.querySelector(`#editAmenities input[value="${val}"]`);
        if (cb) cb.checked = true;
      });

      editImagePreview.innerHTML = "";
      modal.style.display = "flex";
    }

    if (e.target.closest(".delete-btn")) {
      if (confirm("Delete this listing?")) {
        e.target.closest("li").remove();
      }
    }

  });

  /* ================= CLOSE MODAL ================= */
  closeModalBtn.addEventListener("click", function () {
    modal.style.display = "none";
  });

  /* ================= SAVE EDIT ================= */
  editForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = editTitle.value;
    const type = editType.options[editType.selectedIndex].text;
    const rent = editRent.value;
    const address = editAddress.value;

    if (currentItem) {
      currentItem.querySelector(".activity-text").innerHTML =
        `<i class="fas fa-check-circle"></i> ${title} • ${type} • ₹${rent} • ${address}`;
    }

    modal.style.display = "none";
  });

  /* ================= IMAGE UPLOAD PREVIEW ================= */
  editUploadBox.addEventListener("click", function () {
    editPhotoInput.click();
  });

  editPhotoInput.addEventListener("change", function () {
    editImagePreview.innerHTML = "";
    const files = Array.from(editPhotoInput.files).slice(0, 5);

    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = function (e) {
        const img = document.createElement("img");
        img.src = e.target.result;
        editImagePreview.appendChild(img);
      };
      reader.readAsDataURL(file);
    });
  });

  /* ================= TEST WHATSAPP ================= */
  document.getElementById("editTestWhatsapp").addEventListener("click", function () {
    const num = document.getElementById("editWhatsapp").value;
    if (num.length === 10) window.open(`https://wa.me/91${num}`, "_blank");
  });

  /* ================= TEST MAP ================= */
  document.getElementById("editTestMapBtn").addEventListener("click", function () {
    const link = document.getElementById("editMapLink").value;
    if (link) window.open(link, "_blank");
  });

});
