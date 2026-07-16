document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("propertyForm");
    const photoInput = document.getElementById("photoInput");
    const imagePreview = document.getElementById("imagePreview");
    const uploadBox = document.getElementById("uploadBox");
    const submitBtn = document.querySelector(".btn-submit");

    // ================= IMAGE UPLOAD =================

    uploadBox.addEventListener("click", () => {
        photoInput.click();
    });

    photoInput.addEventListener("change", function () {

        const files = Array.from(this.files);

        imagePreview.innerHTML = "";

        if (files.length > 5) {
            alert("Maximum 5 photos allowed.");
            this.value = "";
            return;
        }

        for (const file of files) {

            if (!file.type.startsWith("image/")) {
                alert("Only image files are allowed.");
                this.value = "";
                return;
            }

            if (file.size > 2 * 1024 * 1024) {
                alert("Each image must be under 2 MB.");
                this.value = "";
                return;
            }

            const reader = new FileReader();

            reader.onload = function (e) {

                const img = document.createElement("img");

                img.src = e.target.result;
                img.style.maxWidth = "120px";
                img.style.margin = "5px";
                img.style.borderRadius = "8px";

                imagePreview.appendChild(img);

            };

            reader.readAsDataURL(file);

        }

    });

    // ================= WHATSAPP TEST =================

    document.getElementById("testWhatsapp").addEventListener("click", function () {

        const phone = document.getElementById("whatsapp").value.replace(/\D/g, "");

        if (phone.length !== 10 || !/^[6-9]\d{9}$/.test(phone)) {
            alert("Enter a valid 10 digit WhatsApp number.");
            return;
        }

        window.open(`https://wa.me/91${phone}`, "_blank");

    });

    // ================= GOOGLE MAP TEST =================

    document.getElementById("testMapBtn").addEventListener("click", function () {

        const link = document.getElementById("mapLink").value.trim();

        if (!link) {
            alert("Please enter Google Maps link.");
            return;
        }

        window.open(link, "_blank");

    });

    // ================= SUBMIT =================

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        if (!form.checkValidity()) {
            alert("Please fill all required fields.");
            return;
        }

        submitBtn.disabled = true;
        submitBtn.innerText = "Posting...";

        const formData = new FormData(form);

        const amenities = [];

        document
            .querySelectorAll(".amenities-grid input:checked")
            .forEach(cb => amenities.push(cb.value));

        const property = {

            ownerName: formData.get("ownerName"),

            title: formData.get("title"),

            type: formData.get("type"),

            rent: formData.get("rent"),

            tenants: formData.get("tenants"),

            contact: formData.get("contact"),

            whatsapp: formData.get("whatsapp"),

            address: formData.get("address"),

            map: formData.get("mapLink"),

            description: formData.get("description"),

            amenities: amenities,

            date: new Date().toLocaleDateString("en-GB"),

            status: "Pending"

        };

        let properties = JSON.parse(localStorage.getItem("properties")) || [];

        properties.push(property);

        localStorage.setItem(
            "properties",
            JSON.stringify(properties)
        );

        console.log("Saved Properties:", properties);

        setTimeout(function () {

            alert("✅ Property Listed Successfully!");

            form.reset();

            imagePreview.innerHTML = "";

            submitBtn.disabled = false;

            submitBtn.innerText = "Post Listing Now";

        }, 500);

    });

});