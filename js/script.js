document.addEventListener("DOMContentLoaded", () => {

    // =================================
    // 1. MOBILE NAVIGATION
    // =================================

    const navContainer = document.querySelector(".nav-container");
    const navLinks = document.querySelector(".nav-links");

    if (navContainer && navLinks) {

        const menuButton = document.createElement("button");

        menuButton.className = "menu-toggle";
        menuButton.innerHTML = "☰";
        menuButton.setAttribute("aria-label", "Toggle navigation");
        menuButton.setAttribute("aria-expanded", "false");

        navContainer.appendChild(menuButton);

        const mobileStyle = document.createElement("style");

        mobileStyle.textContent = `
            .menu-toggle {
                display: none;
                background: transparent;
                color: white;
                border: 1px solid #ffffff30;
                border-radius: 8px;
                padding: 8px 12px;
                font-size: 20px;
                cursor: pointer;
            }

            @media(max-width:700px) {
                .nav-container {
                    position: relative;
                }

                .menu-toggle {
                    display: block;
                }

                .nav-links.mobile-open {
                    display: flex;
                    position: absolute;
                    top: 70px;
                    left: 0;
                    width: 100%;
                    padding: 22px;
                    background: #101629;
                    flex-direction: column;
                    align-items: flex-start;
                    gap: 18px;
                    border-bottom: 1px solid #ffffff20;
                }
            }
        `;

        document.head.appendChild(mobileStyle);

        menuButton.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("mobile-open");

            menuButton.innerHTML = isOpen ? "✕" : "☰";

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("mobile-open");

                menuButton.innerHTML = "☰";

                menuButton.setAttribute("aria-expanded", "false");

            });

        });

    }


    // =================================
    // 2. SCROLL REVEAL ANIMATIONS
    // =================================

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-text, .detail-card, " +
        ".skill-card, .project-card, .timeline-item, " +
        ".education-card, .contact-box"
    );

    const revealStyle = document.createElement("style");

    revealStyle.textContent = `
        .reveal-element {
            opacity: 0;
            transform: translateY(25px);
            transition: opacity .7s ease, transform .7s ease;
        }

        .reveal-element.revealed {
            opacity: 1;
            transform: translateY(0);
        }

        @media(prefers-reduced-motion: reduce) {
            .reveal-element {
                opacity: 1;
                transform: none;
                transition: none;
            }
        }
    `;

    document.head.appendChild(revealStyle);

    revealElements.forEach(element => {

        element.classList.add("reveal-element");

    });

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("revealed");

        });

    }


    // =================================
    // 3. ACTIVE NAVIGATION
    // =================================

    const sections = document.querySelectorAll("main section");

    const navigationLinks = document.querySelectorAll(
        ".nav-links a"
    );

    if ("IntersectionObserver" in window) {

        const activeObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        navigationLinks.forEach(link => {

                            link.classList.remove("active");

                            if (
                                link.getAttribute("href") ===
                                "#" + entry.target.id
                            ) {

                                link.classList.add("active");

                            }

                        });

                    }

                });

            },
            {
                rootMargin: "-25% 0px -65% 0px"
            }
        );

        sections.forEach(section => {

            activeObserver.observe(section);

        });

    }


    // =================================
    // 4. DYNAMIC FOOTER YEAR
    // =================================

    const footer = document.querySelector("#footer p");

    if (footer) {

        footer.innerHTML =
            `© ${new Date().getFullYear()} Mayur Girase. All Rights Reserved.`;

    }


    // =================================
    // 5. BACK TO TOP BUTTON
    // =================================

    const backToTop = document.createElement("button");

    backToTop.innerHTML = "↑";

    backToTop.className = "back-to-top";

    backToTop.setAttribute("aria-label", "Back to top");

    document.body.appendChild(backToTop);

    const backStyle = document.createElement("style");

    backStyle.textContent = `
        .back-to-top {
            position: fixed;
            right: 25px;
            bottom: 25px;
            width: 45px;
            height: 45px;
            border: none;
            border-radius: 12px;
            background: linear-gradient(135deg,#8957ff,#22d3ee);
            color: white;
            font-size: 23px;
            cursor: pointer;
            z-index: 999;
            opacity: 0;
            visibility: hidden;
            transform: translateY(10px);
            transition: .3s;
        }

        .back-to-top.visible {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }

        .nav-links a.active {
            color: #22d3ee;
        }
    `;

    document.head.appendChild(backStyle);

    window.addEventListener("scroll", () => {

        backToTop.classList.toggle(
            "visible",
            window.scrollY > 400
        );

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // =================================
    // 6. PROJECT CARD HOVER EFFECT
    // =================================

    document.querySelectorAll(".project-card").forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transition = "transform .3s ease";

        });

    });


    // =================================
    // 7. HERO INTRODUCTION
    // =================================

    const heroText = document.querySelector(".hero-text");

    if (heroText) {

        heroText.style.animation = "heroEntrance 1s ease both";

        const heroStyle = document.createElement("style");

        heroStyle.textContent = `
            @keyframes heroEntrance {
                from {
                    opacity: 0;
                    transform: translateY(25px);
                }

                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;

        document.head.appendChild(heroStyle);

    }


    console.log("Mayur Girase Portfolio Loaded Successfully!");

});