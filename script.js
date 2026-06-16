/* =========================
   ACTIVE NAVBAR
========================= */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 200;
        const sectionHeight = section.clientHeight;

        if (
            pageYOffset >= sectionTop
        ) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            `#${current}`
        ) {
            link.classList.add("active");
        }

    });

});

/* =========================
   BACK TO TOP BUTTON
========================= */

const backToTop =
document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){

        backToTop.style.display = "block";

    }else{

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});

/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const revealElements =
document.querySelectorAll(
".section, .project-card, .skill-card, .certificate-card, .service-card"
);

const revealOnScroll = () => {

    revealElements.forEach(el => {

        const windowHeight =
        window.innerHeight;

        const revealTop =
        el.getBoundingClientRect().top;

        if(revealTop < windowHeight - 100){

            el.style.opacity = "1";
            el.style.transform =
            "translateY(0px)";

        }

    });

};

revealElements.forEach(el => {

    el.style.opacity = "0";

    el.style.transform =
    "translateY(60px)";

    el.style.transition =
    "all .8s ease";

});

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();

/* =========================
   MOBILE MENU
========================= */

const menuBtn =
document.querySelector(".menu-btn");

const navMenu =
document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("show");

});

/* =========================
   TYPEWRITER EFFECT
========================= */

const subtitle =
document.querySelector(".hero-content h2");

const text =
"Computer Science Student & Web Developer";

let i = 0;

function typing(){

    if(i < text.length){

        subtitle.textContent +=
        text.charAt(i);

        i++;

        setTimeout(
        typing,
        60
        );

    }

}

if(subtitle){

    subtitle.textContent = "";

    typing();

}

/* =========================
   PARTICLES
========================= */

const particles =
document.getElementById("particles");

for(let i = 0; i < 50; i++){

    const particle =
    document.createElement("span");

    particle.classList.add("particle");

    particle.style.left =
    Math.random() * 100 + "%";

    particle.style.top =
    Math.random() * 100 + "%";

    particle.style.animationDuration =
    5 + Math.random() * 10 + "s";

    particles.appendChild(
    particle
    );

}

/* =========================
   CURSOR GLOW EFFECT
========================= */

const glow =
document.createElement("div");

glow.classList.add("cursor-glow");

document.body.appendChild(glow);

document.addEventListener(
"mousemove",
(e)=>{

    glow.style.left =
    e.clientX + "px";

    glow.style.top =
    e.clientY + "px";

});

/* =========================
   STATS COUNTER
========================= */

const counters =
document.querySelectorAll(".stat-card h3");

const runCounter = () => {

    counters.forEach(counter => {

        const target =
        parseInt(
        counter.innerText
        );

        let count = 0;

        const update = () => {

            if(count < target){

                count++;

                counter.innerText =
                count + "+";

                requestAnimationFrame(
                update
                );

            }

        };

        update();

    });

};

setTimeout(
runCounter,
1000
);