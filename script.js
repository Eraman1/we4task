// Mobile menu toggle
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// Hero Carousel functionality
let currentSlide = 0;
const slides = 3;
const carouselInner = document.getElementById('carousel-inner');
const indicators = document.querySelectorAll('.carousel-indicator');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

function updateCarousel() {
    if (carouselInner) {
        carouselInner.style.transform = `translateX(-${currentSlide * 100}%)`;

        indicators.forEach((indicator, index) => {
            if (index === currentSlide) {
                indicator.classList.add('bg-white');
                indicator.classList.remove('bg-white/60');
            } else {
                indicator.classList.add('bg-white/60');
                indicator.classList.remove('bg-white');
            }
        });
    }
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides;
    updateCarousel();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides) % slides;
    updateCarousel();
}

if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
}

if (indicators.length > 0) {
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentSlide = index;
            updateCarousel();
        });
    });

    // Auto-play carousel
    setInterval(nextSlide, 5000);
}

// Projects Carousel functionality
let currentProjectSet = 0;
const projectSets = 3;
const projectsContainer = document.getElementById('projects-container');
const projectIndicators = document.querySelectorAll('.project-indicator');
const projectsPrevBtn = document.getElementById('projects-prev');
const projectsNextBtn = document.getElementById('projects-next');

function updateProjectsCarousel() {
    if (projectsContainer) {
        projectsContainer.style.transform = `translateX(-${currentProjectSet * 100}%)`;

        projectIndicators.forEach((indicator, index) => {
            if (index === currentProjectSet) {
                indicator.classList.add('bg-brand-blue');
                indicator.classList.remove('bg-gray-300');
            } else {
                indicator.classList.add('bg-gray-300');
                indicator.classList.remove('bg-brand-blue');
            }
        });
    }
}

function nextProjectSet() {
    currentProjectSet = (currentProjectSet + 1) % projectSets;
    updateProjectsCarousel();
}

function prevProjectSet() {
    currentProjectSet = (currentProjectSet - 1 + projectSets) % projectSets;
    updateProjectsCarousel();
}

if (projectsNextBtn && projectsPrevBtn) {
    projectsNextBtn.addEventListener('click', nextProjectSet);
    projectsPrevBtn.addEventListener('click', prevProjectSet);
}

if (projectIndicators.length > 0) {
    projectIndicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentProjectSet = index;
            updateProjectsCarousel();
        });
    });
}

// Tab functionality for projects page
const tabButtons = document.querySelectorAll('.tab-button');
const projectContents = document.querySelectorAll('.projects-content');

if (tabButtons.length > 0) {
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            tabButtons.forEach(btn => {
                btn.classList.remove('active', 'bg-white', 'text-gray-900', 'shadow-sm');
                btn.classList.add('text-gray-600');
            });

            // Add active class to clicked button
            button.classList.add('active', 'bg-white', 'text-gray-900', 'shadow-sm');
            button.classList.remove('text-gray-600');

            // Hide all project contents
            projectContents.forEach(content => {
                content.classList.add('hidden');
            });

            // Show corresponding content
            const targetId = button.id.replace('tab-', 'projects-');
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.remove('hidden');
            }
        });
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        // Close mobile menu if open
        if (mobileMenu) {
            mobileMenu.classList.add('hidden');
        }
    });
});

// Initialize carousels when page loads
document.addEventListener('DOMContentLoaded', function () {
    updateCarousel();
    updateProjectsCarousel();
});

// Active navigation highlighting
function setActiveNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        link.classList.remove('text-brand-blue', 'font-semibold');
        link.classList.add('text-gray-700');

        if ((currentPage === 'index.html' || currentPage === '') && href === 'index.html') {
            link.classList.add('text-brand-blue', 'font-semibold');
            link.classList.remove('text-gray-700');
        } else if (currentPage === 'about.html' && href === 'about.html') {
            link.classList.add('text-brand-blue', 'font-semibold');
            link.classList.remove('text-gray-700');
        } else if (currentPage === 'services.html' && href === 'services.html') {
            link.classList.add('text-brand-blue', 'font-semibold');
            link.classList.remove('text-gray-700');
        } else if (currentPage === 'projects.html' && href === 'projects.html') {
            link.classList.add('text-brand-blue', 'font-semibold');
            link.classList.remove('text-gray-700');
        } else if (currentPage === 'contact.html' && href === 'contact.html') {
            link.classList.add('text-brand-blue', 'font-semibold');
            link.classList.remove('text-gray-700');
        } else if (currentPage === 'career.html' && href === 'career.html') {
            link.classList.add('text-brand-blue', 'font-semibold');
            link.classList.remove('text-gray-700');
        }

    });
}

// Call setActiveNavigation when page loads
document.addEventListener('DOMContentLoaded', setActiveNavigation);