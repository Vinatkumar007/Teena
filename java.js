
    
        // Initialize AOS (Animate on Scroll)
        AOS.init({
            duration: 800,
            offset: 100,
            once: true
        });

        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navLinks = document.querySelector('.nav-links');
        
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.innerHTML = navLinks.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });

        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });

        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.getElementById('header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Typing animation
        const typedTextSpan = document.getElementById('typed-text');
        const textArray = ["Web Developer", "Tech Learner", "Creative Coder", "Data Entry Operator"];
        let textArrayIndex = 0;
        let charIndex = 0;
        
        function type() {
            if (charIndex < textArray[textArrayIndex].length) {
                typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, 100);
            } else {
                setTimeout(erase, 1500);
            }
        }
        
        function erase() {
            if (charIndex > 0) {
                typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, 50);
            } else {
                textArrayIndex++;
                if (textArrayIndex >= textArray.length) textArrayIndex = 0;
                setTimeout(type, 500);
            }
        }
        
        // Start typing animation on page load
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(type, 1000);
        });

        // Animate skill bars on scroll
        function animateSkillBars() {
            const skillBars = document.querySelectorAll('.skill-progress');
            skillBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                if (isElementInViewport(bar)) {
                    bar.style.width = width + '%';
                }
            });
        }
        
        function isElementInViewport(el) {
            const rect = el.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        }
        
        window.addEventListener('scroll', animateSkillBars);
        // Initial check on page load
        animateSkillBars();

        // Form submission
        const contactForm = document.getElementById('contactForm');
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! I will get back to you soon.');
            contactForm.reset();
        });

        // Resume download button
        const downloadResumeBtn = document.getElementById('downloadResume');
        downloadResumeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Resume download will be available soon! In the meantime, feel free to contact me directly.');
        });

        // GSAP animations for hero section
        gsap.from('.hero-text h1', {duration: 1.2, y: 50, opacity: 0, ease: 'power3.out'});
        gsap.from('.hero-text h2', {duration: 1.2, y: 50, opacity: 0, ease: 'power3.out', delay: 0.2});
        gsap.from('.typing-text', {duration: 1, y: 30, opacity: 0, ease: 'power3.out', delay: 0.4});
        gsap.from('.cta-buttons', {duration: 1, y: 30, opacity: 0, ease: 'power3.out', delay: 0.6});
        gsap.from('.hero-image-placeholder', {duration: 1.5, scale: 0.8, opacity: 0, ease: 'power3.out', delay: 0.8});
    