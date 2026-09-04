// ========================================
// PORTFOLIO INITIALIZED
// ========================================

console.log("Rutvik Portfolio — initialized");


// ========================================
// SMOOTH SCROLL
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// ========================================
// PORTFOLIO INTERACTIONS
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Rutvik Portfolio — interactions loaded");


    // ========================================
    // SCROLL REVEAL
    // ========================================

    const revealElements = document.querySelectorAll(
        ".project-card, " +
        ".skill-card, " +
        ".experience-item, " +
        ".about-main, " +
        ".education-card, " +
        ".principle, " +
        ".contact-card"
    );


    revealElements.forEach((element) => {
        element.classList.add("reveal");
    });


    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("revealed");

                observer.unobserve(entry.target);

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );


    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });



    // ========================================
    // ACTIVE NAVIGATION
    // ========================================

    const sections = document.querySelectorAll(
        "section[id]"
    );

    const navLinks = document.querySelectorAll(
        'a[href^="#"]'
    );


    const sectionObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) {
                    return;
                }

                const currentId = entry.target.getAttribute("id");


                navLinks.forEach((link) => {

                    const href = link.getAttribute("href");

                    link.classList.toggle(
                        "active",
                        href === `#${currentId}`
                    );

                });

            });

        },
        {
            threshold: 0.2,
            rootMargin: "-25% 0px -65% 0px"
        }
    );


    sections.forEach((section) => {
        sectionObserver.observe(section);
    });



    // ========================================
    // NAVBAR SCROLL STATE
    // ========================================

    const navbar = document.querySelector(
        ".navbar, nav, header"
    );


    const updateNavbar = () => {

        if (!navbar) {
            return;
        }

        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 40
        );

    };


    window.addEventListener(
        "scroll",
        updateNavbar,
        { passive: true }
    );


    updateNavbar();



    // ========================================
    // PROJECT CARD TILT
    // ========================================

    const projectCards = document.querySelectorAll(
        ".project-card"
    );


    projectCards.forEach((card) => {

        card.addEventListener("mousemove", (event) => {

            if (window.innerWidth < 800) {
                return;
            }


            const rect = card.getBoundingClientRect();


            const x =
                (event.clientX - rect.left) /
                rect.width;


            const y =
                (event.clientY - rect.top) /
                rect.height;


            const rotateX = (0.5 - y) * 3;
            const rotateY = (x - 0.5) * 3;


            card.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-3px)
            `;

        });


        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

        });

    });



    // ========================================
    // SKILL CARD HOVER
    // ========================================

    const skillCards = document.querySelectorAll(
        ".skill-card"
    );


    skillCards.forEach((card) => {

        card.addEventListener("mouseenter", () => {

            card.classList.add("skill-hover");

        });


        card.addEventListener("mouseleave", () => {

            card.classList.remove("skill-hover");

        });

    });



    // ========================================
    // COPY EMAIL
    // ========================================

    const emailLinks = document.querySelectorAll(
        'a[href^="mailto:"]'
    );


    emailLinks.forEach((link) => {

        link.addEventListener("contextmenu", async (event) => {

            event.preventDefault();

            const email = link
                .getAttribute("href")
                .replace("mailto:", "");


            try {

                await navigator.clipboard.writeText(email);

                showToast("Email copied");

            } catch (error) {

                console.log(
                    "Could not copy email:",
                    error
                );

            }

        });

    });



    // ========================================
    // TOAST
    // ========================================

    function showToast(message) {

        let toast = document.querySelector(
            ".portfolio-toast"
        );


        if (!toast) {

            toast = document.createElement("div");

            toast.className =
                "portfolio-toast";

            document.body.appendChild(toast);

        }


        toast.textContent = message;

        toast.classList.add("show");


        setTimeout(() => {

            toast.classList.remove("show");

        }, 1800);

    }



    // ========================================
    // CURRENT YEAR
    // ========================================

    const yearElements = document.querySelectorAll(
        "[data-current-year]"
    );


    yearElements.forEach((element) => {

        element.textContent =
            new Date().getFullYear();

    });



    // ========================================
    // REDUCED MOTION
    // ========================================

    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;


    if (reducedMotion) {

        document.documentElement.classList.add(
            "reduce-motion"
        );

    }

});

