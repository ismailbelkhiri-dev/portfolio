/* ==========================================================================
   Mobile menu toggle
   ========================================================================== */
const menuIcon = document.querySelector('#menu-icon');   // the button
const menuIconGlyph = menuIcon.querySelector('i');        // the icon inside it
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
    navbar.classList.toggle('active');
    menuIconGlyph.classList.toggle('bx-x');

    const isOpen = navbar.classList.contains('active');
    menuIcon.setAttribute('aria-expanded', isOpen);
});

/* ==========================================================================
   Dark / light theme toggle
   ========================================================================== */
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Respect whatever theme the person picked on a previous visit
if (localStorage.getItem('theme') === 'light') {
    body.classList.add('light-mode');
}

// particles.js stores its running instance on window.pJSDom — tear it down
// before starting a new one
function destroyExistingParticles() {
    if (window.pJSDom && window.pJSDom.length > 0) {
        window.pJSDom[0].pJS.fn.vendors.destroypJS();
        window.pJSDom = [];
    }
}

// Picks which colors the particles should use, based on the current theme
function getParticleColors(isLight) {
    if (isLight) {
        return {
            lineColor: '#761cca',
            particleColor: ['#ffd900', '#ffac00']
        };
    } else {
        return {
            lineColor: '#ffd900',
            particleColor: ['#761cca', '#a855f7', '#ffd900', '#ffac00']
        };
    }
}

// particles.js can't be re-themed in place, so we tear the instance down
// and start a fresh one with colors that match the current theme
function reloadParticles() {
    const isLight = body.classList.contains('light-mode');
    destroyExistingParticles();

    const colors = getParticleColors(isLight);

    particlesJS('particles-js', {
        particles: {
            number: { value: 90, density: { enable: true, value_area: 800 } },
            color: { value: colors.particleColor },
            shape: { type: 'circle', stroke: { width: 0, color: '#000000' } },
            opacity: { value: 0.85, random: true, anim: { enable: false, speed: 1, opacity_min: 0.4, sync: false } },
            size: { value: 5, random: true, anim: { enable: false, speed: 40, size_min: 0.1, sync: false } },
            line_linked: { enable: true, distance: 150, color: colors.lineColor, opacity: 0.6, width: 1.5 },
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

    if (body.classList.contains('light-mode')) {
        localStorage.setItem('theme', 'light');
    } else {
        localStorage.setItem('theme', 'dark');
    }

    reloadParticles();
});

/* ==========================================================================
   Scroll behaviour — active nav link, sticky header, closing the mobile menu,
   and kicking off the About section's stat counters the first time they scroll into view
   ========================================================================== */
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('header nav a');
const header = document.querySelector('header');
let countersHaveStarted = false;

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

            if (sectionId === 'about' && !countersHaveStarted) {
                animateCounters();
                countersHaveStarted = true;
            }
        }
    });

    header.classList.toggle('sticky', scrollPos > 100);

    menuIconGlyph.classList.remove('bx-x');
    navbar.classList.remove('active');
    menuIcon.setAttribute('aria-expanded', 'false');
};

/* ==========================================================================
   Scroll reveal animations (ScrollReveal library)
   Wrapped in a typeof check: if the CDN ever fails to load this library,
   the rest of the file (tabs, lightbox, contact form...) still runs fine.
   ========================================================================== */
if (typeof ScrollReveal !== 'undefined') {
    ScrollReveal({
        reset: true,
        distance: '80px',
        duration: '2000',
        delay: 200
    });
    ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
    ScrollReveal().reveal('.home-img, .services-container, .project-box, .contactme .mycontact', { origin: 'bottom' });
    ScrollReveal().reveal('.home-content h1, .about-img, .contactme img', { origin: 'left' });
    ScrollReveal().reveal('.home-bio, .about-content, .contactme form', { origin: 'right' });
} else {
    console.warn('ScrollReveal failed to load — scroll animations skipped, rest of the site still works.');
}

/* ==========================================================================
   Animated role text in the hero section (Typed.js)
   ========================================================================== */
if (typeof Typed !== 'undefined') {
    new Typed('#bk_type', {
        strings: ['<i>Frontend Developer.</i>'],
        typeSpeed: 90,
        backspeed: 150,
        loop: true,
        fadOut: true
    });
} else {
    // Typed.js didn't load — just show the plain text instead of an empty gap
    document.getElementById('bk_type').textContent = 'Frontend Developer.';
    console.warn('Typed.js failed to load — showing static text instead.');
}

/* ==========================================================================
   About section tabs (Bio / Skills / Experience)
   ========================================================================== */
const tabButtons = document.querySelectorAll('.tab-btn');

function animateSkillBars() {
    document.querySelectorAll('.skill-fill').forEach((bar) => {
        bar.style.width = `${bar.dataset.width}%`;
    });
}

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

/* ==========================================================================
   Stat counters — count up from 0 the first time the About section is seen
   (triggered from the scroll handler above)
   ========================================================================== */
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

/* ==========================================================================
   Project lightbox — click a project card to preview it
   ========================================================================== */
const lightbox = document.getElementById('projectLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDesc = document.getElementById('lightboxDesc');
const lightboxClose = document.getElementById('lightboxClose');

// tracks which link opened the lightbox, so focus can return to it on close
let lightboxTrigger = null;

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    if (lightboxTrigger) {
        lightboxTrigger.focus();
    }
}

document.querySelectorAll('[data-lightbox]').forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();

        lightboxTrigger = link;

        lightboxImg.src = link.dataset.img;
        lightboxImg.alt = link.dataset.title;
        lightboxTitle.textContent = link.dataset.title;
        lightboxDesc.textContent = link.dataset.desc;

        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        lightboxClose.focus(); // move keyboard focus into the dialog
    });
});

lightboxClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
});

/* ==========================================================================
   Contact form — sends the message through EmailJS
   Wrapped in a typeof check so a blocked/failed CDN doesn't break the form
   in a confusing way — the visitor gets a clear message instead.
   ========================================================================== */
const EMAILJS_PUBLIC_KEY = 'ySsyZlQ6J8daLLdjH';
const EMAILJS_SERVICE_ID = 'ismailbelkhiridev';
const EMAILJS_TEMPLATE_ID = 'template_fkfrazk';

if (typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const btnText = submitBtn.querySelector('.btn-text');
const btnLoader = submitBtn.querySelector('.btn-loader');
const btnIcon = submitBtn.querySelector('.btn-icon');

// Runs when EmailJS successfully sends the message
function handleEmailSuccess() {
    contactForm.style.display = 'none';
    document.getElementById('form-success').style.display = 'flex';
}

// Runs when EmailJS fails to send the message
function handleEmailError(error) {
    console.error('EmailJS error:', error);
    btnText.textContent = 'Failed — Try Again';
    btnLoader.style.display = 'none';
    btnIcon.style.display = 'inline';
    submitBtn.disabled = false;
    submitBtn.style.background = '#e74c3c';
}

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    // Spam honeypot — real visitors never see or fill this field, so if it's
    // not empty the submission came from a bot. Pretend it worked and stop.
    if (document.getElementById('cf-company').value !== '') {
        contactForm.style.display = 'none';
        document.getElementById('form-success').style.display = 'flex';
        return;
    }

    if (typeof emailjs === 'undefined') {
        btnText.textContent = 'Unavailable — email me directly';
        console.warn('EmailJS failed to load — the contact form cannot send right now.');
        return;
    }

    submitBtn.disabled = true;
    btnText.textContent = 'Sending…';
    btnLoader.style.display = 'inline';
    btnIcon.style.display = 'none';

    emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm)
        .then(handleEmailSuccess)
        .catch(handleEmailError);
});
