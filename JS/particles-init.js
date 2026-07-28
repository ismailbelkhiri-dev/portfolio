// Sets up the particles.js background on first page load.
// This always renders with the dark-mode colors — once the user actually
// toggles the theme, script.js takes over and rebuilds the particles with
// colors that match the chosen theme (see reloadParticles in script.js).

particlesJS('particles-js', {
    particles: {
        number: {
            value: 80,
            density: { enable: true, value_area: 800 }
        },
        color: {
            value: ['#761cca', '#a855f7', '#ffd900', '#ffac00']
        },
        shape: {
            type: 'circle',
            stroke: { width: 0, color: '#000000' }
        },
        opacity: {
            value: 0.85,
            random: true,
            anim: { enable: false, speed: 1, opacity_min: 0.4, sync: false }
        },
        size: {
            value: 5,
            random: true,
            anim: { enable: false, speed: 40, size_min: 0.1, sync: false }
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: '#ffd900',
            opacity: 0.6,
            width: 1.5
        },
        move: {
            enable: true,
            speed: 6,
            direction: 'none',
            random: false,
            straight: false,
            out_mode: 'out',
            attract: { enable: false, rotateX: 600, rotateY: 1200 }
        }
    },
    interactivity: {
        detect_on: 'canvas',
        events: {
            onhover: { enable: true, mode: 'repulse' },
            onclick: { enable: true, mode: 'push' },
            resize: true
        },
        modes: {
            repulse: { distance: 200 },
            push: { particles_nb: 4 }
        }
    },
    retina_detect: true
});
