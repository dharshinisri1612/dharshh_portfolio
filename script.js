/* =====================================================
   DHARSHINI SRI PORTFOLIO JAVASCRIPT
===================================================== */


/* ================= THEME ================= */

const themeToggle = document.getElementById("theme-toggle");

const themeIcon = themeToggle.querySelector("i");


const savedTheme = localStorage.getItem("portfolio-theme");


if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeIcon.classList.remove("fa-moon");

    themeIcon.classList.add("fa-sun");

}


themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");


    const isDark =
        document.body.classList.contains("dark");


    if (isDark) {

        themeIcon.classList.remove("fa-moon");

        themeIcon.classList.add("fa-sun");

        localStorage.setItem(
            "portfolio-theme",
            "dark"
        );

    } else {

        themeIcon.classList.remove("fa-sun");

        themeIcon.classList.add("fa-moon");

        localStorage.setItem(
            "portfolio-theme",
            "light"
        );

    }

});



/* ================= MOBILE MENU ================= */

const menuBtn =
    document.getElementById("menu-btn");

const navbar =
    document.getElementById("navbar");


const menuIcon =
    menuBtn.querySelector("i");


menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("open");


    if (navbar.classList.contains("open")) {

        menuIcon.classList.remove("fa-bars");

        menuIcon.classList.add("fa-xmark");

    } else {

        menuIcon.classList.remove("fa-xmark");

        menuIcon.classList.add("fa-bars");

    }

});



/* ================= CLOSE MENU ================= */

const navLinks =
    document.querySelectorAll(".nav-link");


navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("open");

        menuIcon.classList.remove("fa-xmark");

        menuIcon.classList.add("fa-bars");

    });

});



/* ================= TYPING EFFECT ================= */

const typingText =
    document.getElementById("typing-text");


const roles = [

    "Full Stack Developer",
    "UI/UX Designer",
    "Web Developer",
    "Creative Thinker",
    "IT Student"

];


let roleIndex = 0;

let characterIndex = 0;

let deleting = false;


function typeEffect() {

    const currentRole =
        roles[roleIndex];


    if (!deleting) {

        typingText.textContent =
            currentRole.substring(
                0,
                characterIndex + 1
            );

        characterIndex++;


        if (characterIndex === currentRole.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    } else {

        typingText.textContent =
            currentRole.substring(
                0,
                characterIndex - 1
            );

        characterIndex--;


        if (characterIndex === 0) {

            deleting = false;

            roleIndex++;

            if (roleIndex >= roles.length) {

                roleIndex = 0;

            }

        }

    }


    const speed =
        deleting ? 55 : 90;


    setTimeout(typeEffect, speed);

}


typeEffect();



/* ================= ACTIVE NAVIGATION ================= */

const sections =
    document.querySelectorAll("section");


window.addEventListener("scroll", () => {

    let currentSection = "";


    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;


        const sectionHeight =
            section.offsetHeight;


        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
                sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");


        const target =
            link.getAttribute("href");


        if (target === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});



/* ================= PROJECT CARDS ================= */

const projectCards =
    document.querySelectorAll(".project-card");


projectCards.forEach(card => {

    card.addEventListener("click", (event) => {

        if (
            event.target.closest("a")
        ) {
            return;
        }


        const destination =
            card.dataset.href;


        if (destination) {

            window.location.href =
                destination;

        }

    });


    card.addEventListener("keydown", (event) => {

        if (
            event.key === "Enter" ||
            event.key === " "
        ) {

            event.preventDefault();

            const destination =
                card.dataset.href;


            if (destination) {

                window.location.href =
                    destination;

            }

        }

    });

});



/* ================= CONTACT FORM ================= */


/* ================= CONTACT FORM ================= */

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const button = contactForm.querySelector("button");
        const originalHTML = button.innerHTML;

        const contactData = {
            name: document.getElementById("contact-name").value.trim(),
            email: document.getElementById("contact-email").value.trim(),
            subject: document.getElementById("contact-subject").value.trim(),
            message: document.getElementById("contact-message").value.trim()
        };

        button.disabled = true;
        button.textContent = "Sending...";

        try {
            const response = await fetch(
                "http://localhost:3000/api/contact",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(contactData)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to send message");
            }

            button.innerHTML =
                '<i class="fa-solid fa-check"></i> Message Sent!';

            button.style.background = "#22c55e";

            contactForm.reset();

        } catch (error) {

            button.textContent = "Could not send. Try again";
            console.error("Contact form error:", error);

        } finally {

            setTimeout(() => {
                button.innerHTML = originalHTML;
                button.style.background = "";
                button.disabled = false;
            }, 2500);
        }
    });
}


/* ================= BACK TO TOP ================= */

const backToTop =
    document.getElementById("back-to-top");


window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});



/* ================= SCROLL REVEAL ================= */

const revealElements =
    document.querySelectorAll(
        ".section-title, .skill-category, .project-card, .experience-card, .certificate-card"
    );


const observer =
    new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "reveal-visible"
                    );

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});



/* ================= MOUSE GLOW ================= */

const hero =
    document.querySelector(".hero");


hero.addEventListener("mousemove", (event) => {

    const x =
        event.clientX;

    const y =
        event.clientY;


    hero.style.background =
        `radial-gradient(
            450px circle at ${x}px ${y}px,
            rgba(124,58,237,0.08),
            transparent 65%
        )`;

});


hero.addEventListener("mouseleave", () => {

    hero.style.background = "";

});


/* LOAD PROJECTS FROM DATABASE */

async function loadProjects() {

    try {

        const response = await fetch(
            "http://localhost:3000/api/projects"
        );

        const projects = await response.json();

        const projectContainer =
            document.getElementById("projects-container");

        projectContainer.innerHTML = "";

        projects.forEach((project, index) => {

            const card = document.createElement("div");

            card.className = "project-card clickable";

            card.innerHTML = `
                <span class="project-number">
                    ${String(index + 1).padStart(2, "0")}
                </span>

                <div class="project-icon">
                    <i class="fa-solid fa-code"></i>
                </div>

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <div class="project-tech">
                    ${project.technologies.map(tech =>
                        `<span>${tech}</span>`
                    ).join("")}
                </div>

                <a href="${project.githubLink || "#"}"
                   class="project-link"
                   target="_blank">
                    View Project
                    <i class="fa-solid fa-arrow-right"></i>
                </a>
            `;

            projectContainer.appendChild(card);

        });

    } catch (error) {

        console.error("Error loading projects:", error);

    }

}

loadProjects();
