// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll button
document.getElementById('scroll-btn').addEventListener('click', () => {
    document.getElementById('intro').scrollIntoView({ behavior: 'smooth' });
});

// Fade-in animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Modal for images
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const closeBtn = document.getElementsByClassName('close')[0];

document.querySelectorAll('.cafeteria-img').forEach(img => {
    img.addEventListener('click', () => {
        modal.style.display = 'block';
        modalImg.src = img.src;
    });
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Map
const map = L.map('map').setView([42.8805, -8.5448], 16);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

const cafeterias = [
    {
        name: 'Cáscara Café',
        coords: [42.8805, -8.5448],
        desc: 'Café de especialidad con variedades internacionales y ambiente acogedor.',
        score: (5+5+5+5+4+5)/6
    },
    {
        name: 'La Garita',
        coords: [42.8800, -8.5450],
        desc: 'Espacio amplio y luminoso con vocación social y música en vivo.',
        score: (4+4+4+5+5+5)/6
    },
    {
        name: 'Rua Bella',
        coords: [42.8790, -8.5460],
        desc: 'Lugar cercano con tapas incluidas y ambiente variable.',
        score: (3+5+5+4+4+4)/6
    },
    {
        name: 'La Cuca',
        coords: [42.8810, -8.5430],
        desc: 'Espacio temático para familias con decoración de animales de granja.',
        score: (4+3+3+4+3+4)/6
    },
    {
        name: 'Espacio X',
        coords: [42.8820, -8.5420],
        desc: 'Cafetería tranquila dentro del museo CGAC, ideal para trabajar.',
        score: (5+5+4+5+3+5)/6
    }
];

const createMarker = (label) => {
    return L.divIcon({
        className: 'custom-marker',
        html: `<span>${label}</span>`,
        iconSize: [42, 42],
        iconAnchor: [21, 42],
        popupAnchor: [0, -36]
    });
};

cafeterias.forEach((cafe, index) => {
    const marker = L.marker(cafe.coords, { icon: createMarker(index + 1) }).addTo(map);
    marker.bindPopup(`<strong>${cafe.name}</strong><br>${cafe.desc}<br><strong>Puntuación: ${cafe.score.toFixed(1)}/5</strong>`);
});

// Animate progress bars on scroll
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bars = entry.target.querySelectorAll('.progress');
            bars.forEach(bar => {
                const value = bar.parentElement.dataset.value;
                bar.style.setProperty('--width', `${value * 20}%`);
                bar.classList.add('animate');
            });
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.calificacion-card').forEach(card => {
    progressObserver.observe(card);
});