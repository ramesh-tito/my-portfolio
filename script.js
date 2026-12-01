
const canvas = document.getElementById("paintCanvas");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function createSmoke(x, y) {

    for (let i = 0; i < 5; i++) {

        particles.push({
            x: x + (Math.random() - 0.5) * 8,
            y: y + (Math.random() - 0.5) * 8,
            radius: Math.random() * 12 + 5,
            alpha: 0.35,
            vx: (Math.random() - 0.5) * 2.5,
            vy: -Math.random() * 3 - 1,
            life: 1
        });
    }

    if (particles.length > 250) {
        particles.splice(0, particles.length - 250);
    }
}

window.addEventListener("pointermove", (e) => {
    createSmoke(e.clientX, e.clientY);
    
 hero.addEventListener("dblclick", function () {
    hero.classList.add("exit-effect");

    setTimeout(() => {
        document.getElementById("about").scrollIntoView({
            behavior: "smooth"
        });

        hero.classList.remove("exit-effect");
        cv.style.transform = "";
        cv.style.opacity = "";
    }, 850);
});
});

function animateSmoke() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {

        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        p.radius += 0.35;
        p.alpha -= 0.008;
        p.vx += (Math.random() - 0.5) * 0.15;

        const gradient = ctx.createRadialGradient(
            p.x, p.y, 0,
            p.x, p.y, p.radius
        );

        gradient.addColorStop(0, "rgba(255,255,255,0.22)");
        gradient.addColorStop(0.4, "rgba(210,215,220,0.12)");
        gradient.addColorStop(1, "rgba(180,190,200,0)");

        ctx.globalAlpha = Math.max(0, p.alpha);

        ctx.beginPath();
        ctx.ellipse(
            p.x, p.y,
            p.radius,
            p.radius * 1.8,
            Math.random() * 0.5,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = gradient;
        ctx.fill();

        if (p.alpha <= 0) {
            particles.splice(i, 1);
        }
    }

    ctx.globalAlpha = 1;

    requestAnimationFrame(animateSmoke);
}

animateSmoke();
// GOLDEN CUSTOM CURSOR

const dot = document.createElement("div");
const ring = document.createElement("div");

dot.className = "cursor-dot";
ring.className = "cursor-ring";

document.body.appendChild(ring);
document.body.appendChild(dot);

let mouseX = 0;
let mouseY = 0;

let ringX = 0;
let ringY = 0;

window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    dot.style.left = mouseX + "px";
    dot.style.top = mouseY + "px";
});

function moveRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;

    ring.style.left = ringX + "px";
    ring.style.top = ringY + "px";

    requestAnimationFrame(moveRing);
}

moveRing();

// Hover animation
document.querySelectorAll("a, button").forEach(item => {
    item.addEventListener("mouseenter", () => {
        ring.classList.add("hover");
    });

    item.addEventListener("mouseleave", () => {
        ring.classList.remove("hover");
    });
});



// SKILLS SCROLL ANIMATION

const skillSection = document.querySelector(".skills");

const skillObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            document.querySelectorAll(".progress-bar").forEach(bar => {
                bar.style.width = bar.dataset.width;
            });

            skillObserver.unobserve(entry.target);
        }

    });

}, { threshold: 0.2 });

if (skillSection) {
    skillObserver.observe(skillSection);
}
const projectCards = document.querySelectorAll(".project-card");

const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

projectCards.forEach((card) => {
    projectObserver.observe(card);
});



emailjs.init({
    publicKey: "Ktl6E_rsX8DvkZc5-"
});

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const status = document.getElementById("form-status");
    const button = document.getElementById("send-btn");

    button.disabled = true;
    button.textContent = "Sending...";

    emailjs.sendForm(
        "service_7qlcs2g",
        "template_typfmld",
        this
    )
    .then(function() {
        status.textContent = "Message sent successfully!";
        status.style.color = "#d4af37";
        contactForm.reset();
        button.textContent = "Send Message ↗";
        button.disabled = false;
    })
    .catch(function(error) {
        status.textContent = "Message failed. Please try again.";
        status.style.color = "red";
        button.textContent = "Send Message ↗";
        button.disabled = false;
        console.error(error);
    });
});

window.addEventListener("load", function() {
    const loader = document.getElementById("loader");

    setTimeout(function() {
        loader.classList.add("hide");
    }, 1200);
});

const typingText = document.getElementById("typing-text");

const words = [
    "Frontend Developer!",
    "Full Stack Developer!",
    "Software Developer!"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1500;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});
