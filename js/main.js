// ==========================
// LIGHTBOX GALLERY
// ==========================

const galleryImages = [
    "images/gallery1.jpg",
    "images/gallery2.jpg",
    "images/gallery3.jpg",
    "images/gallery4.jpg",
    "images/gallery5.jpg",
    "images/gallery6.jpg",
    "images/gallery7.jpg",
    "images/gallery8.jpg",
    "images/gallery9.jpg",
    "images/gallery10.jpg",
    "images/gallery11.jpeg",
    "images/gallery12.jpeg",
    "images/gallery13.jpeg",
    "images/gallery14.jpeg",
    "images/gallery15.jpeg",
    "images/gallery16.jpeg",
    "images/gallery17.jpeg",
    "images/gallery18.jpeg"
];
let currentIndex = 0;
// =====================================
// SUCCESS POPUP
// =====================================

const successPopup = document.getElementById("successPopup");
const closeSuccess =
document.getElementById("closeSuccessPopup");
const popupImage = document.getElementById("popupImage");
const currentImageText = document.getElementById("currentImage");
const galleryPopup = document.getElementById("galleryPopup");
const fullNameInput = document.getElementById("fullName");
const mobileInput = document.getElementById("mobile");
const emailInput = document.getElementById("email");
const cityInput = document.getElementById("city");
const courseSelectInput = document.getElementById("courseSelect");
const messageInput = document.getElementById("message");
const selectedCourse = document.getElementById("selectedCourse");
galleryImages.forEach(src => {
    const img = new Image();
    img.src = src;
});

function openGallery(index = 0) {
    currentIndex = index;
    galleryPopup.style.display = "flex";
    document.body.style.overflow = "hidden";
    showImage();
}

function showImage() {
    popupImage.src = galleryImages[currentIndex];
    currentImageText.textContent = `${currentIndex + 1} / ${galleryImages.length}`;
}

function nextImage() {
    currentIndex++;

    if (currentIndex >= galleryImages.length) {
        currentIndex = 0;
    }

    showImage();
}

function prevImage() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = galleryImages.length - 1;
    }

    showImage();
}

function closeGallery() {
    galleryPopup.style.display = "none";
    document.body.style.overflow = "auto";
}

window.addEventListener("keydown", function (e) {

    if (galleryPopup && galleryPopup.style.display === "flex") {

        if (e.key === "ArrowRight") {
            e.preventDefault();
            nextImage();
        }

        if (e.key === "ArrowLeft") {
            e.preventDefault();
            prevImage();
        }

        if (e.key === "Escape") {
            closeGallery();
        }

    }

});


// ==========================
// HERO 3D EFFECT
// ==========================

const heroContainer = document.querySelector(".hero-image");
const heroImage = document.querySelector(".hero-image img");
const heroGlow = document.querySelector(".hero-glow");

if (heroContainer && heroImage && heroGlow) {

    heroContainer.addEventListener("mousemove", function(e){

        const rect = this.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 15;
        const rotateX = ((y / rect.height) - 0.5) * -15;

        heroImage.style.transform =
            `perspective(1200px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.04)`;

        heroGlow.style.left = x + "px";
        heroGlow.style.top = y + "px";

        heroGlow.style.width = "420px";
        heroGlow.style.height = "420px";

    });

    heroContainer.addEventListener("mouseleave", function(){

        heroImage.style.transform =
            "perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)";

        heroGlow.style.left = "50%";
        heroGlow.style.top = "50%";

        heroGlow.style.width = "450px";
        heroGlow.style.height = "450px";

    });

}
// ==========================
// AUTO SELECT COURSE
// ==========================

const applyButtons = document.querySelectorAll(".course-content a");
const courseSelect = document.getElementById("courseSelect");

if (courseSelect && applyButtons.length > 0) {

    applyButtons.forEach(button => {

        button.addEventListener("click", function () {

            const course = this.dataset.course;

            courseSelect.value = course;

if (selectedCourse) {
    selectedCourse.textContent = course;
}

if (fullNameInput) {
    setTimeout(() => {
        fullNameInput.focus();
    }, 700);
}

        });

    });

}
// ==============================
// EmailJS Initialization
// ==============================

emailjs.init({
    publicKey: "v7qXCLxgU7fVtHzHT",
});

// ==============================
// Admission Form
// ==============================
function resetSubmitButton(button) {
    button.disabled = false;
    button.innerHTML = "Apply Now";
}
const admissionForm = document.getElementById("admissionForm");
const loadingPopup = document.getElementById("loadingPopup");

if (admissionForm) {

    admissionForm.addEventListener("submit", function (e) {

        e.preventDefault();
        const submitBtn = admissionForm.querySelector('button[type="submit"]');

submitBtn.disabled = true;

submitBtn.innerHTML = "⏳ Submitting...";
       

const fullName = fullNameInput.value.trim();
const mobile = mobileInput.value.trim();
const email = emailInput.value.trim();
const course = courseSelectInput.value;

// All validations passed
loadingPopup.style.display = "flex";    
        const templateParams = {

            full_name: fullName,

            mobile: mobile,

            email: email,

city: cityInput.value.trim(),

course: course,


message: messageInput.value.trim()
        };

fetch("https://script.google.com/macros/s/AKfycbylB7uAo5G2AcyJX2EduhOPGO92GQKBV-DgP9Z2Rjrlgkp5Rw_9W4C0Ng8gui_y6Tcx/exec", {

    method: "POST",

    body: JSON.stringify(templateParams)

})
.then(response => response.json())

.then(function (result) {

    // Add Application ID returned by Google Apps Script
    templateParams.application_id = result.applicationId;

    return emailjs.send(
        "service_ce809pf",
        "template_bqeb7nj",
        templateParams
    );

})

.then(function () {

    return emailjs.send(
        "service_ce809pf",
        "template_sphpf6w",
        templateParams
    );

})

.then(function () {

    loadingPopup.style.display = "none";

   successPopup.style.display = "flex";

    admissionForm.reset();

    showToast("✅ Application submitted successfully!", "success");

    // Reset selected course
    if (courseSelect) {
        courseSelect.selectedIndex = 0;
    }
    if (selectedCourse) {
    selectedCourse.textContent = "";
}

resetSubmitButton(submitBtn);

})

.catch(function (error) {

   loadingPopup.style.display = "none";

    resetSubmitButton(submitBtn);

    console.error(error);

    showToast("❌ Something went wrong.");

});
    });

}



if (closeSuccess) {

    closeSuccess.addEventListener("click", function () {

        successPopup.style.display = "none";

    });

}

// Close popup when clicking outside
window.addEventListener("click", function (e) {

    if (e.target === successPopup) {

        successPopup.style.display = "none";

    }

    if (e.target === galleryPopup) {

        closeGallery();

    }

});
// ==============================
// TOAST NOTIFICATION
// ==============================

function showToast(message, type = "error") {

    const toast = document.createElement("div");

    toast.className = `toast ${type}`;

  toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("show");
    }, 100);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {
            toast.remove();
        }, 300);

    }, 3000);

}
// =====================================
// MOBILE MENU
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector("nav ul");
const navLinks = document.querySelectorAll("nav ul li a");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("active");

        if (navMenu.classList.contains("active")) {

            menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';

        } else {

            menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';

        }

    });

    // Close menu after clicking a link
    navLinks.forEach(link => {

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");

            menuToggle.innerHTML = "☰";

        });

    });

}
// ================= CONTACT FORM - WHATSAPP =================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();
        const submitBtn = contactForm.querySelector("button");

submitBtn.disabled = true;
submitBtn.innerHTML = "⏳ Redirecting to WhatsApp...";

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const phone = document.getElementById("contactPhone").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        const whatsappMessage =
`Hello IMF Goa,

I would like to enquire about your courses.

👤 Name: ${name}
📧 Email: ${email}
📱 Phone: ${phone}

💬 Message:
${message}

Thank you.`;

        const whatsappURL =
`https://wa.me/918055771355?text=${encodeURIComponent(whatsappMessage)}`;

        setTimeout(() => {

    window.open(whatsappURL, "_blank");

    contactForm.reset();

    submitBtn.disabled = false;
    submitBtn.innerHTML = "Send Message";

}, 1500);

        contactForm.reset();

    });

}