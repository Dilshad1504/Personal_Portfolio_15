// ===== 1. NAVBAR — Scroll pe background change =====

window.addEventListener("scroll", function() {

    // Navbar scrolled class
    var navbar = document.getElementById("mainNav");
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

    // Back to top button show/hide
    var backBtn = document.getElementById("backTopBtn");
    if (window.scrollY > 400) {
        backBtn.classList.add("show");
    } else {
        backBtn.classList.remove("show");
    }

    // Active nav link highlight
    highlightNavLink();

});


// ===== 2. ACTIVE NAV LINK =====

function highlightNavLink() {
    var sections = document.querySelectorAll("section");
    var navLinks = document.querySelectorAll(".nav-btn");

    var i;
    for (i = 0; i < sections.length; i++) {
        var section = sections[i];
        var sectionTop = section.offsetTop - 120;
        var sectionId = section.getAttribute("id");

        if (window.scrollY >= sectionTop) {
            var j;
            for (j = 0; j < navLinks.length; j++) {
                navLinks[j].classList.remove("active-link");
                if (navLinks[j].getAttribute("href") === "#" + sectionId) {
                    navLinks[j].classList.add("active-link");
                }
            }
        }
    }
}


// ===== 3. BACK TO TOP =====

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ===== 4. TYPING EFFECT =====
// Ek array hai roles ka, ek ek karke type hoga

var roles = [
    "Frontend Developer",
    "UI/UX Designer",
    "Bootstrap Expert",
    "JavaScript Dev",
    "Web Creator"
];

var currentRole = 0; // Abhi kon sa role chal raha hai
var currentChar = 0; // Abhi tak kitne characters type hue
var isDeleting = false; // Delete ho raha hai ya type

function typeEffect() {
    var roleText = document.getElementById("roleText");
    var fullText = roles[currentRole];

    if (isDeleting === false) {
        // Type karo
        currentChar = currentChar + 1;
        roleText.innerHTML = fullText.substring(0, currentChar);
    } else {
        // Delete karo
        currentChar = currentChar - 1;
        roleText.innerHTML = fullText.substring(0, currentChar);
    }

    var speed = 120; // Default typing speed

    if (isDeleting === true) {
        speed = 60; // Delete thoda fast hota hai
    }

    // Poora type ho gaya — ruko phir delete karo
    if (isDeleting === false && currentChar === fullText.length) {
        speed = 1800;
        isDeleting = true;
    }

    // Poora delete ho gaya — next role pe jao
    if (isDeleting === true && currentChar === 0) {
        isDeleting = false;
        currentRole = currentRole + 1;
        if (currentRole >= roles.length) {
            currentRole = 0; // List khatam — wapas pehle pe
        }
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

// Start karo typing
typeEffect();


// ===== 5. PROJECT FILTER =====

function filterProjects(clickedBtn, category) {

    // Step 1: Sare filter buttons se "active" class hatao
    var allBtns = document.querySelectorAll(".filter-btn");
    var i;
    for (i = 0; i < allBtns.length; i++) {
        allBtns[i].classList.remove("active");
    }

    // Step 2: Jo button click hua uspe "active" lagao
    clickedBtn.classList.add("active");

    // Step 3: Projects show/hide karo
    var allProjects = document.querySelectorAll(".project-item");
    var j;
    for (j = 0; j < allProjects.length; j++) {
        var project = allProjects[j];
        var projectCat = project.getAttribute("data-cat");

        if (category === "all") {
            // Sab dikhao
            project.classList.remove("hidden");
        } else {
            // Sirf matching category dikhao
            if (projectCat.indexOf(category) !== -1) {
                project.classList.remove("hidden");
            } else {
                project.classList.add("hidden");
            }
        }
    }
}


// ===== 6. CONTACT FORM VALIDATION =====

function sendMessage() {

    // Input fields ki values lo
    var name = document.getElementById("inputName").value;
    var email = document.getElementById("inputEmail").value;
    var subject = document.getElementById("inputSubject").value;
    var message = document.getElementById("inputMessage").value;
    var alertBox = document.getElementById("alertBox");
    var sendBtn = document.getElementById("sendBtn");

    // Spaces hatao check ke liye
    var nameTrimmed = name.trim();
    var emailTrimmed = email.trim();
    var subjectTrimmed = subject.trim();
    var messageTrimmed = message.trim();

    // Check karo koi field empty toh nahi
    if (nameTrimmed === "" || emailTrimmed === "" || subjectTrimmed === "" || messageTrimmed === "") {
        alertBox.innerHTML = '<div class="msg-error"><i class="bi bi-exclamation-triangle-fill me-2"></i>Please fill in all fields!</div>';
        return; // Aage mat jao
    }

    // Email valid hai ya nahi (@ aur . hona chahiye)
    if (emailTrimmed.indexOf("@") === -1 || emailTrimmed.indexOf(".") === -1) {
        alertBox.innerHTML = '<div class="msg-error"><i class="bi bi-exclamation-triangle-fill me-2"></i>Please enter a valid email address!</div>';
        return;
    }

    // Button ko loading state do
    sendBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
    sendBtn.disabled = true;

    // 1.5 second baad success message dikhao (simulate sending)
    setTimeout(function() {

        // Success message
        alertBox.innerHTML = '<div class="msg-success"><i class="bi bi-check-circle-fill me-2"></i>Message sent successfully! I will get back to you soon.</div>';

        // Button wapas normal karo
        sendBtn.innerHTML = '<i class="bi bi-send-fill me-2"></i>Send Message';
        sendBtn.disabled = false;

        // Form fields clear karo
        document.getElementById("inputName").value = "";
        document.getElementById("inputEmail").value = "";
        document.getElementById("inputSubject").value = "";
        document.getElementById("inputMessage").value = "";

        // 5 second baad alert message hide karo
        setTimeout(function() {
            alertBox.innerHTML = "";
        }, 5000);

    }, 1500);
}


// ===== 7. SMOOTH SCROLL — Nav links click =====

var navLinks = document.querySelectorAll('a[href^="#"]');
var k;
for (k = 0; k < navLinks.length; k++) {
    navLinks[k].addEventListener("click", function(e) {
        var targetId = this.getAttribute("href");
        var targetSection = document.querySelector(targetId);

        if (targetSection) {
            e.preventDefault();
            targetSection.scrollIntoView({
                behavior: "smooth"
            });

            // Mobile me navbar band karo
            var navMenu = document.getElementById("navMenu");
            if (navMenu.classList.contains("show")) {
                var bsCollapse = bootstrap.Collapse.getInstance(navMenu);
                if (bsCollapse) {
                    bsCollapse.hide();
                }
            }
        }
    });
}