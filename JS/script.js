// mobile menu
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

// dark / light theme toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Respect the choice made on a previous visit
if (localStorage.getItem('theme') === 'light') {
    body.classList.add('light-mode');
}

// particles.js can't be re-themed in place, so we tear it down
// and start a fresh instance with colors that match the theme
function reloadParticles() {
    const isLight = body.classList.contains('light-mode');

    if (window.pJSDom && window.pJSDom.length > 0) {
        window.pJSDom[0].pJS.fn.vendors.destroypJS();
        window.pJSDom = [];
    }

    const lineColor = isLight ? '#761cca' : '#ffd900';
    const particleColor = isLight
        ? ['#ffd900', '#ffac00']
        : ['#761cca', '#a855f7', '#ffd900', '#ffac00'];

    particlesJS('particles-js', {
        particles: {
            number: { value: 90, density: { enable: true, value_area: 800 } },
            color: { value: particleColor },
            shape: { type: 'circle', stroke: { width: 0, color: '#000000' } },
            opacity: { value: 0.85, random: true, anim: { enable: false, speed: 1, opacity_min: 0.4, sync: false } },
            size: { value: 5, random: true, anim: { enable: false, speed: 40, size_min: 0.1, sync: false } },
            line_linked: { enable: true, distance: 150, color: lineColor, opacity: 0.6, width: 1.5 },
            move: { enable: true, speed: 4, direction: 'none', random: false, straight: false, out_mode: 'out', attract: { enable: false, rotateX: 600, rotateY: 1200 } }
        },
        interactivity: {
            detect_on: 'canvas',
            events: { onhover: { enable: true, mode: 'repulse' }, onclick: { enable: true, mode: 'push' }, resize: true },
            modes: { repulse: { distance: 200 }, push: { particles_nb: 4 } }
        },
        retina_detect: true
    });
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    localStorage.setItem('theme', body.classList.contains('light-mode') ? 'light' : 'dark');
    reloadParticles();
});

// scroll behavior — highlight the active nav link, make the
// header sticky, and close the mobile menu once the page moves
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('header nav a');
const header = document.querySelector('header');

window.onscroll = () => {
    const scrollPos = window.scrollY;

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;
        const isInView = scrollPos >= sectionTop && scrollPos < sectionBottom;

        if (isInView) {
            const sectionId = section.getAttribute('id');
            navLinks.forEach((link) => link.classList.remove('active'));
            document.querySelector(`header nav a[href*=${sectionId}]`).classList.add('active');
        }
    });

    header.classList.toggle('sticky', scrollPos > 100);

    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

// scroll reveal animations
ScrollReveal({
    reset: true,
    distance: '80px',
    duration: '2000',
    delay: 200
});
ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .services-container, .project-box, .contactme .mycontact', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img, .contactme img', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-content, .contactme form', { origin: 'right' });

// animated role text in the hero section (typed.js)
new Typed('#bk_type', {
    strings: ['<i>Frontend Developer.</i>'],
    typeSpeed: 90,
    backspeed: 150,
    loop: true,
    fadOut: true
});

// about section tabs (bio / skills / experience)
const tabButtons = document.querySelectorAll('.tab-btn');

tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
        tabButtons.forEach((btn) => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach((content) => content.classList.remove('active'));

        button.classList.add('active');
        document.getElementById(`tab-${button.dataset.tab}`).classList.add('active');

        if (button.dataset.tab === 'skills') {
            animateSkillBars();
        }
    });
});

function animateSkillBars() {
    document.querySelectorAll('.skill-fill').forEach((bar) => {
        bar.style.width = `${bar.dataset.width}%`;
    });
}

// stat counters — count up from 0 the first time the About section scrolls into view
function animateCounters() {
    document.querySelectorAll('.stat-num').forEach((counter) => {
        const target = Number(counter.dataset.target);
        const step = Math.ceil(target / 40);
        let count = 0;

        const timer = setInterval(() => {
            count = Math.min(count + step, target);
            counter.textContent = count;
            if (count === target) clearInterval(timer);
        }, 40);
    });
}

const counterObserver = new IntersectionObserver(
    ([entry]) => {
        if (entry.isIntersecting) {
            animateCounters();
            counterObserver.disconnect();
        }
    },
    { threshold: 0.3 }
);
counterObserver.observe(document.querySelector('.about'));

// project lightbox — click a project card to preview it
const lightbox = document.getElementById('projectLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDesc = document.getElementById('lightboxDesc');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('[data-lightbox]').forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();

        lightboxImg.src = link.dataset.img;
        lightboxImg.alt = link.dataset.title;
        lightboxTitle.textContent = link.dataset.title;
        lightboxDesc.textContent = link.dataset.desc;

        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

lightboxClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
});

// contact form — sends the message via emailjs
const EMAILJS_PUBLIC_KEY = 'ySsyZlQ6J8daLLdjH';
const EMAILJS_SERVICE_ID = 'ismailbelkhiridev';
const EMAILJS_TEMPLATE_ID = 'template_fkfrazk';

emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const btnText = submitBtn.querySelector('.btn-text');
const btnLoader = submitBtn.querySelector('.btn-loader');
const btnIcon = submitBtn.querySelector('.btn-icon');

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    // spam honeypot — real visitors never see or fill this field, so if it's
    // not empty the submission came from a bot. Pretend it worked and stop.
    if (document.getElementById('cf-company').value !== '') {
        contactForm.style.display = 'none';
        document.getElementById('form-success').style.display = 'flex';
        return;
    }

    submitBtn.disabled = true;
    btnText.textContent = 'Sending…';
    btnLoader.style.display = 'inline';
    btnIcon.style.display = 'none';

    emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm)
        .then(() => {
            contactForm.style.display = 'none';
            document.getElementById('form-success').style.display = 'flex';
        })
        .catch((error) => {
            console.error('EmailJS error:', error);
            btnText.textContent = 'Failed — Try Again';
            btnLoader.style.display = 'none';
            btnIcon.style.display = 'inline';
            submitBtn.disabled = false;
            submitBtn.style.background = '#e74c3c';
        });
});
