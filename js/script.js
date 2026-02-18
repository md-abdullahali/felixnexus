// Common JavaScript for all pages - Optimized

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', initializeApp);

function initializeApp() {
    setupMobileNavigation();
    setActiveNavLink();
    setupFormHandlers();
    setupScrollAnimations();
    setupLazyLoading();
    animateStatsOnHome();
    animateCounters();
    setupCarousels();
    setupQuickNavSpy();
}

// Mobile Navigation Toggle - Optimized
function setupMobileNavigation() {
    const mobileToggle = document.getElementById('mobileToggle');
    const mainNav = document.getElementById('mainNav');
    
    if (!mobileToggle) return;
    
    mobileToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        updateToggleIcon(mobileToggle, mainNav.classList.contains('active'));
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (event) => {
        if (!event.target.closest('nav') && !event.target.closest('.mobile-toggle')) {
            mainNav.classList.remove('active');
            updateToggleIcon(mobileToggle, false);
        }
    });
    
    // Close mobile menu when clicking a link
    mainNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            updateToggleIcon(mobileToggle, false);
        });
    });
}

function updateToggleIcon(toggle, isActive) {
    toggle.innerHTML = isActive ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
}

// Setup Form Handlers
function setupFormHandlers() {
    const inquiryForm = document.getElementById('inquiryForm');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', handleInquirySubmit);
    }
    
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
    
    const equipmentOrderForm = document.getElementById('equipmentOrderForm');
    if (equipmentOrderForm) {
        equipmentOrderForm.addEventListener('submit', handleEquipmentOrderSubmit);
    }
}

function handleInquirySubmit(e) {
    e.preventDefault();
    const name = this.querySelector('#name')?.value;
    const email = this.querySelector('#email')?.value;
    const service = this.querySelector('#service')?.value;
    
    if (name && email && service) {
        alert(`Thank you ${name}! Your inquiry about ${service} has been received. We'll contact you at ${email} within 24 hours.`);
        this.reset();
    }
}

function handleNewsletterSubmit(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]')?.value;
    
    if (email) {
        alert(`Thank you for subscribing with ${email}! You'll receive our updates soon.`);
        this.reset();
    }
}

function handleEquipmentOrderSubmit(e) {
    e.preventDefault();
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const equipment = formData.get('equipment');
    const duration = formData.get('duration');
    const startDate = formData.get('startDate');
    const location = formData.get('location');
    const requirements = formData.get('requirements');
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Validate all required fields
    if (name && email && phone && equipment && duration && startDate && location) {
        const equipmentLabels = {
            'heavy': 'Heavy Machinery',
            'vehicles': 'Construction Vehicles',
            'power-tools': 'Power Tools & Equipment',
            'scaffolding': 'Scaffolding & Support',
            'hand-tools': 'Hand Tools & Equipment',
            'operators': 'Operator Services'
        };
        
        const equipmentLabel = equipmentLabels[equipment] || equipment;
        
        alert(`Thank you ${name}!\n\nYour equipment rental request has been received:\n\nEquipment: ${equipmentLabel}\nDuration: ${duration}\nStart Date: ${startDate}\nLocation: ${location}\n\nWe'll contact you at ${email} or ${phone} within 24 hours.`);
        this.reset();
    } else {
        alert('Please fill in all required fields.');
    }
}

// Loading screen - Optimized
window.addEventListener('load', () => {
    requestAnimationFrame(() => {
        document.body.classList.add('loaded');
    });
});

// Scroll Animations - Using Intersection Observer for better performance
function setupScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    if (!fadeElements.length) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    
    fadeElements.forEach(element => observer.observe(element));
}

// Lazy Loading Images - Native + Fallback
function setupLazyLoading() {
    const lazyImages = document.querySelectorAll('img.lazy-img, img[data-src]');
    
    if (!lazyImages.length) return;
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        img.classList.remove('lazy-img');
                    }
                    imageObserver.unobserve(img);
                }
            });
        }, { rootMargin: '50px' });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for older browsers
        lazyImages.forEach(img => {
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            }
        });
    }
}

// Animate stats on home page - Optimized with requestAnimationFrame
function animateStatsOnHome() {
    const stats = document.querySelectorAll('.hero-stat h3');
    if (!stats.length) return;
    
    const animateValue = (element, target, duration = 2000) => {
        let current = 0;
        const increment = target / (duration / 16);
        const startTime = performance.now();
        
        const update = () => {
            current += increment;
            if (current >= target) {
                element.textContent = target + '+';
            } else {
                element.textContent = Math.floor(current) + '+';
                requestAnimationFrame(update);
            }
        };
        
        requestAnimationFrame(update);
    };
    
    // Start animation when visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.textContent);
                animateValue(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => observer.observe(stat));
}

function animateCounters() {
    const counters = document.querySelectorAll('.stat-value[data-target]');
    if (!counters.length) return;
    
    const animate = (el) => {
        const target = parseFloat(el.dataset.target || '0');
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        const plus = el.dataset.plus === 'true';
        const duration = 1800;
        let current = 0;
        const increment = target / (duration / 16);
        
        const step = () => {
            current += increment;
            if (current >= target) {
                const final = Math.round(target);
                el.textContent = `${prefix}${final}${plus ? '+' : ''}${suffix}`;
            } else {
                const val = Math.floor(current);
                el.textContent = `${prefix}${val}${plus ? '+' : ''}${suffix}`;
                requestAnimationFrame(step);
            }
        };
        
        requestAnimationFrame(step);
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animate(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });
    
    counters.forEach(c => observer.observe(c));
}

// Set active navigation link based on current page
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        
        if (currentPage === 'index.html' || currentPage === '' || currentPage.includes('index')) {
            if (href === 'index.html') link.classList.add('active');
        } else if (href === currentPage) {
            link.classList.add('active');
        }
    });
}

// Smooth scrolling for anchor links - Delegated
document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    
    e.preventDefault();
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        const headerHeight = document.querySelector('header')?.offsetHeight || 90;
        const targetPosition = targetElement.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
});

// Carousel Setup
function setupCarousels() {
    const carousels = document.querySelectorAll('.carousel-container');
    
    carousels.forEach((carousel, carouselIndex) => {
        const slides = carousel.querySelectorAll('.carousel-slide');
        const dots = carousel.querySelectorAll('.carousel-dot');
        const prevBtn = carousel.querySelector('.carousel-arrow.prev');
        const nextBtn = carousel.querySelector('.carousel-arrow.next');
        
        if (!slides.length) return;
        
        let currentSlide = 0;
        const totalSlides = slides.length;
        
        function showSlide(index) {
            if (index >= totalSlides) currentSlide = 0;
            if (index < 0) currentSlide = totalSlides - 1;
            
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            slides[currentSlide].classList.add('active');
            if (dots[currentSlide]) dots[currentSlide].classList.add('active');
        }
        
        function nextSlide() {
            currentSlide++;
            if (currentSlide >= totalSlides) currentSlide = 0;
            showSlide(currentSlide);
        }
        
        function prevSlide() {
            currentSlide--;
            if (currentSlide < 0) currentSlide = totalSlides - 1;
            showSlide(currentSlide);
        }
        
        // Event listeners
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);
        
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide = index;
                showSlide(currentSlide);
            });
        });
        
        // Auto-rotate carousel every 5 seconds
        setInterval(nextSlide, 5000);
        
        // Show first slide
        showSlide(0);
    });
}

function setupQuickNavSpy() {
    const nav = document.querySelector('.quick-nav');
    if (!nav) return;
    const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
    const targets = links
        .map(a => document.querySelector(a.getAttribute('href')))
        .filter(Boolean);
    if (!targets.length) return;
    
    const headerHeight = document.querySelector('header')?.offsetHeight || 80;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = '#' + entry.target.id;
                links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === id));
            }
        });
    }, { rootMargin: `-${headerHeight + 20}px 0px -70% 0px`, threshold: 0.1 });
    
    targets.forEach(t => observer.observe(t));
}
