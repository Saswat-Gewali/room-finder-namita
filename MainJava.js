// =====================
// MOBILE MENU TOGGLE
// =====================
const menuBtn = document.getElementById("mobile-menu");
const navList = document.getElementById("nav-list");

if (menuBtn && navList) {
  menuBtn.addEventListener("click", () => {
    navList.classList.toggle("active");
  });

  window.addEventListener("click", (e) => {
    if (!navList.contains(e.target) && !menuBtn.contains(e.target)) {
      navList.classList.remove("active");
    }
  });
}
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navList.classList.remove("active");
  });
});


// Close menu if user clicks outside
window.addEventListener("click", (e) => {
  if (!navList.contains(e.target) && !menuBtn.contains(e.target)) {
    navList.classList.remove("active");
  }
});

// =====================
// FAQ TOGGLE
// =====================
document.querySelectorAll(".faq-question").forEach(q => {
  q.addEventListener("click", () => {
    const item = q.parentElement;
    const answer = item.querySelector(".faq-answer");

    item.classList.toggle("active");

    if (item.classList.contains("active")) {
      answer.style.maxHeight = answer.scrollHeight + "px";
    } else {
      answer.style.maxHeight = null;
    }
  });
});


// =====================
// CONTACT FORM
// =====================
const contactForm = document.getElementById("contactForm");

contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("userName").value.trim();
  const email = document.getElementById("userEmail").value.trim();
  const message = document.getElementById("userMessage").value.trim();

  if (!name || !email || !message) {
    alert("Please fill all fields");
    return;
  }

  console.log({ name, email, message });
  contactForm.reset();
  alert("Message sent successfully!");
});

// =====================
// SEARCH FORM
// =====================
const searchForm = document.querySelector(".search-container");

searchForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Search feature coming soon!");
});
