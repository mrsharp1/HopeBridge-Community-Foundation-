// Tailwind Configuration
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: '#1E7F5C',
                secondary: '#F4B400',
                dark: '#2B2B2B',
                light: '#F5F7F6',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Poppins', 'Montserrat', 'sans-serif'],
                display: ['Outfit', 'sans-serif'],
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out forwards',
                'slide-up': 'slideUp 0.6s ease-out forwards',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                }
            }
        }
    }
}

// HopeBridge Foundation Core Logic
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initThemeToggle();
    initAnimations();
    initImpactCounters();
    initFormHandlers();
});

// Navigation Logic
function initNavigation() {
    const nav = document.getElementById('main-nav');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMobileMenu = document.getElementById('close-mobile-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = mobileMenu.querySelectorAll('a');

    // Sticky Nav Shadow on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            nav.classList.add('shadow-lg', 'bg-white/95', 'dark:bg-gray-950/95');
            nav.classList.remove('bg-white/80', 'dark:bg-gray-950/80');
        } else {
            nav.classList.remove('shadow-lg', 'bg-white/95', 'dark:bg-gray-950/95');
            nav.classList.add('bg-white/80', 'dark:bg-gray-950/80');
        }
    });

    // Mobile Menu Toggle
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('translate-x-full');
    });

    const closeMenu = () => {
        mobileMenu.classList.add('translate-x-full');
    };

    closeMobileMenu.addEventListener('click', closeMenu);

    // Close mobile menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

// Theme Toggle Logic
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;

    // Check for saved theme
    if (localStorage.getItem('theme') === 'dark' ||
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        html.classList.add('dark');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            html.classList.toggle('dark');
            const theme = html.classList.contains('dark') ? 'dark' : 'light';
            localStorage.setItem('theme', theme);
        });
    }
}

// Animation Logic using Intersection Observer
function initAnimations() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Impact Counter Animation
function initImpactCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    const inc = target / speed;

                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 1);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// Form Submission Handlers
function initFormHandlers() {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = form.querySelector('button[type="submit"]') || form.querySelector('button');
            if (!submitBtn) return;

            const originalText = submitBtn.innerHTML;

            // Visual feedback
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i data-lucide="loader-2" class="animate-spin w-5 h-5 mx-auto"></i>';
            if (window.lucide) lucide.createIcons();

            setTimeout(() => {
                submitBtn.classList.remove('bg-primary', 'bg-secondary', 'bg-dark');
                submitBtn.classList.add('bg-green-500', 'text-white');
                submitBtn.innerHTML = '<i data-lucide="check-circle" class="w-5 h-5 mx-auto"></i> Success!';
                if (window.lucide) lucide.createIcons();

                form.reset();

                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.classList.remove('bg-green-500', 'text-white');
                    submitBtn.classList.add('bg-primary'); // Default back to primary
                    submitBtn.innerHTML = originalText;
                    if (window.lucide) lucide.createIcons();
                }, 3000);
            }, 1500);
        });
    });
}
