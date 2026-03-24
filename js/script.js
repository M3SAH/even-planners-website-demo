document.addEventListener('DOMContentLoaded', () => {
    
    // --- Header Scroll Logic (Only dynamic on Home page) ---
    const header = document.getElementById('header');
    const isHome = document.body.classList.contains('home');
    
    if (isHome) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // --- Mobile Navigation Toggle ---
    const hamburger = document.getElementById('hamburger');
    const navList = document.querySelector('.nav-list');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navList.classList.toggle('active');
        
        // Ensure header becomes dark when menu is opened at the top (Home page only)
        if(isHome) {
            if(!header.classList.contains('scrolled') && navList.classList.contains('active')) {
                header.style.backgroundColor = 'var(--bg-dark)';
            } else if (window.scrollY <= 50) {
                header.style.backgroundColor = 'transparent';
            }
        }
    });

    // --- Scroll Fade-in Animations (Intersection Observer) ---
    const animatedElements = document.querySelectorAll('.animate-up');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // --- Booking Form Submission Simulation ---
    const bookingForm = document.getElementById('booking-form');

    if(bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const eventType = document.getElementById('event-type').value;
            
            alert(`Thank you, ${name}! Your request for a ${eventType} has been received. Our team at Grand Events Specialists will contact you shortly via WhatsApp or Phone to finalize details.`);
            
            bookingForm.reset();
        });
    }
});