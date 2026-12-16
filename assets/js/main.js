/*==================== MENU SHOW Y HIDDEN ====================*/
const navMenu = document.querySelector("#nav-menu");
const navToggle = document.querySelector("#nav-toggle");
const navClose = document.getElementById("nav-close");

/*===== MENU SHOW =====*/
/* Validate if constant exists */
if (navToggle) {
    navToggle.addEventListener("click", showMenu);
}

function showMenu() {
    navMenu.classList.add("show-menu");
}

/*===== MENU HIDDEN =====*/
/* Validate if constant exists */
if (navClose) {
    navClose.addEventListener("click", () => {
        navMenu.classList.remove("show-menu");
    });
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll(".nav__link");

function linkAction() {
    const navMenu = document.getElementById("nav-menu");
    // when we click on each nav__link, we remove the show menu class
    navMenu.classList.remove("show-menu");
}
navLink.forEach((n) => n.addEventListener("click", linkAction));

/*==================== ACCORDION SKILLS ====================*/
const skillsContent = document.getElementsByClassName("skills__content"),
    skillsHeader = document.querySelectorAll(".skills__header");

function toggleSkills() {
    let itemClass = this.parentNode.className;

    for (let i = 0; i < skillsContent.length; i++) {
        skillsContent[i].className = "skills__content skills__close";
    }

    if (itemClass === "skills__content skills__close") {
        this.parentNode.className = "skills__content skills__open";
    }
}

skillsHeader.forEach((el) => {
    el.addEventListener("click", toggleSkills);
});

/*==================== QUALIFICATION TABS ====================*/
const tabs = document.querySelectorAll("[data-target]"),
    tabContents = document.querySelectorAll("[data-content]");

tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        const target = document.querySelector(tab.dataset.target);

        tabContents.forEach((tabContent) => {
            tabContent.classList.remove("qualification__active");
        });
        target.classList.add("qualification__active");

        tabs.forEach((tab) => {
            tab.classList.remove("qualification__active");
        });
        tab.classList.add("qualification__active");
    });
});

/*==================== SERVICES MODAL ====================*/
const modalViews = document.querySelectorAll(".services__modal"),
    modalBtns = document.querySelectorAll(".services__content"),
    modalCloses = document.querySelectorAll(".services__modal-close");

let modal = function (modalClick) {
    modalViews[modalClick].classList.add("active-modal");
};

modalBtns.forEach((modalBtn, i) => {
    modalBtn.addEventListener("click", () => {
        modal(i);
    });
});

modalCloses.forEach((modalClose) => {
    modalClose.addEventListener("click", () => {
        modalViews.forEach((modalView) => {
            modalView.classList.remove("active-modal");
        });
    });
});

/*==================== PORTFOLIO SWIPER  ====================*/
// let swiperPortfolio = new Swiper(".portfolio__container", {
//     cssMode: true,
//     loop: true,
//     navigation: {
//         nextEl: ".swiper-button-next",
//         prevEl: ".swiper-button-prev",
//     },
//     pagination: {
//         el: ".swiper-pagination",
//         clickable: true,
//     },
// });

/*==================== TESTIMONIAL ====================*/
// let swiperTestimonial = new Swiper(".testimonial_container", {
//     loop: true,
//     grabCursor: true,
//     spaceBetween: 48,

//     pagination: {
//         el: ".swiper-pagination",
//         clickable: true,
//         dynamicBullets: true,
//     },
//     breakpoints: {
//         568: {
//             slidePerView: 2,
//         },
//     },
// });

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll("section[id]");

function scrollActive() {
    const verticalScrollPosition = window.verticalScrollPosition || window.pageYOffset;

    sections.forEach((current) => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 50;
        let sectionId = current.getAttribute("id");

        if (verticalScrollPosition > sectionTop && verticalScrollPosition <= sectionTop + sectionHeight) {
            document
                .querySelector(".nav__menu a[href*=" + sectionId + "]")
                .classList.add("active-link");
        } else {
            document
                .querySelector(".nav__menu a[href*=" + sectionId + "]")
                .classList.remove("active-link");
        }
    });
}

window.addEventListener("scroll", scrollActive);

/*==================== CHANGE BACKGROUND HEADER ====================*/
function scrollHeader() {
    const nav = document.getElementById("header");
    if (window.scrollY >= 80) nav.classList.add("scroll-header");
    else nav.classList.remove("scroll-header");
}

window.addEventListener("scroll", scrollHeader);

/*==================== GLOBAL SCROLLBAR VISIBILITY ====================*/
let globalScrollTimeout;
window.addEventListener('scroll', () => {
    document.body.classList.add('is-scrolling');
    clearTimeout(globalScrollTimeout);
    globalScrollTimeout = setTimeout(() => {
        document.body.classList.remove('is-scrolling');
    }, 1500);
});

/*==================== SHOW SCROLL UP ====================*/
function scrollUp() {
    const scrollUp = document.getElementById("scroll-up");
    if (window.scrollY >= 560) scrollUp.classList.add("show-scroll");
    else scrollUp.classList.remove("show-scroll");
}

window.addEventListener("scroll", scrollUp);

/*==================== DARK LIGHT THEME ====================*/
const themeButton = document.getElementById("theme-button");
const darkTheme = "dark-theme";
const iconTheme = "uil-sun";

const selectedTheme = localStorage.getItem("selected-theme");
const selectedIcon = localStorage.getItem("selected-icon");

const getCurrentTheme = () =>
    document.body.classList.contains(darkTheme) ? "dark" : "light";
const getCurrentIcon = () =>
    document.body.classList.contains(iconTheme) ? "uil-moon" : "uil-sun";

if (selectedTheme) {
    document.body.classList[selectedTheme === "dark" ? "add" : "remove"](
        darkTheme
    );
    themeButton.classList[selectedIcon === "uil-moon" ? "add" : "remove"](
        iconTheme
    );
}

//activate / deactivate the theme manually with the button
themeButton.addEventListener("click", () => {
    //add or remove dark / icon theme
    document.body.classList.toggle(darkTheme);
    themeButton.classList.toggle(iconTheme);

    //we save the theme and the current icon so that the user choose
    localStorage.setItem("selected-theme", getCurrentTheme());
    localStorage.setItem("selected-icon", getCurrentIcon());
});

/*==================== PARALLAX BACKGROUND LOGIC ====================*/
const parallaxLayers = document.querySelectorAll('.parallax-layer');

if (parallaxLayers.length > 0) {
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY; // Use window.scrollY for reliability
        window.requestAnimationFrame(() => {
            parallaxLayers.forEach(layer => {
                const speed = parseFloat(layer.getAttribute('data-speed'));
                // Create a noticeable parallax effect
                // speed 0 = fixed (distant)
                // speed 1 = moves with content (static relative to DOM)
                // we move the layer UP as we scroll DOWN. 
                const yPos = -(scrollY * speed);
                layer.style.transform = `translateY(${yPos}px)`;
            });
        });
    });
}



/*==================== PORTFOLIO MODAL ====================*/
const portfolioModal = document.querySelector('.portfolio__modal');
const portfolioModalContent = document.querySelector('.portfolio__modal-content');
const portfolioModalBody = document.querySelector('.portfolio__modal-body');
const portfolioModalImg = document.querySelector('.portfolio__modal-img');
const portfolioModalTitle = document.querySelector('.portfolio__modal-title');
const portfolioModalClose = document.querySelector('.portfolio__modal-close');
const portfolioItems = document.querySelectorAll('.portfolio__content');

if (portfolioModal) {
    document.body.appendChild(portfolioModal);
}

if (portfolioModal) {
    // Handle scrollbar visibility on scroll
    let scrollTimeout;
    let silentScroll = false;

    if (portfolioModalContent) {
        portfolioModalContent.addEventListener('scroll', () => {
            if (silentScroll) return;
            portfolioModalContent.classList.add('is-scrolling');
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                portfolioModalContent.classList.remove('is-scrolling');
            }, 1000); // 1 second delay before disappearing
        });
    }

    if (portfolioModalClose) {
        portfolioModalClose.addEventListener('click', () => {
            portfolioModal.classList.remove('active-portfolio-modal');
            document.body.style.overflow = 'auto'; // Re-enable body scroll
            document.body.style.paddingRight = '';
        });
    }

    portfolioItems.forEach((item) => {
        item.addEventListener('click', () => {
            const img = item.querySelector('.portfolio__img');
            const title = item.querySelector('.portfolio__title');
            const details = item.querySelector('.portfolio__details');

            if (img) portfolioModalImg.src = img.src;
            if (title) portfolioModalTitle.innerText = title.innerText;
            if (details) portfolioModalBody.innerHTML = details.innerHTML;

            // Ensure scrollbar is hidden on open
            silentScroll = true;
            if (portfolioModalContent) {
                portfolioModalContent.scrollTop = 0;
                portfolioModalContent.classList.remove('is-scrolling');
            }
            setTimeout(() => { silentScroll = false; }, 50);

            portfolioModal.classList.add('active-portfolio-modal');
            document.body.style.paddingRight = (window.innerWidth - document.documentElement.clientWidth) + 'px';
            document.body.style.overflow = 'hidden'; // Lock body scroll
        });
    });

    // Close on click outside
    portfolioModal.addEventListener('click', (e) => {
        if (e.target === portfolioModal) {
            portfolioModal.classList.remove('active-portfolio-modal');
            document.body.style.overflow = 'auto'; // Re-enable body scroll
            document.body.style.paddingRight = '';
        }
    });
}

/*==================== EXPERTISE ACCORDION ====================*/
const expertiseItems = document.querySelectorAll('.expertise__item');

expertiseItems.forEach((item) => {
    const header = item.querySelector('.expertise__header');
    header.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');

        // Close all other items
        expertiseItems.forEach((otherItem) => {
            otherItem.classList.remove('active');
        });

        // Toggle current item
        if (!isOpen) {
            item.classList.add('active');
        }
    });
});
