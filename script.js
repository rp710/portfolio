/* ============================================================
   ROHAL PATEL — PORTFOLIO
   JavaScript: Preloader, Cursor, Animations, Interactions
   ============================================================ */

(function () {
    'use strict';

    // ===== PRELOADER =====
    const preloader = document.getElementById('preloader');
    const preloaderBar = document.getElementById('preloader-bar');
    const preloaderCounter = document.getElementById('preloader-counter');
    let progress = 0;

    function updatePreloader() {
        progress += Math.random() * 12 + 3;
        if (progress > 100) progress = 100;

        preloaderBar.style.width = progress + '%';
        preloaderCounter.textContent = Math.round(progress) + '%';

        if (progress < 100) {
            requestAnimationFrame(() => {
                setTimeout(updatePreloader, 30 + Math.random() * 40);
            });
        } else {
            setTimeout(() => {
                preloader.classList.add('hidden');
                document.body.style.overflow = '';
                initRevealAnimations();
            }, 400);
        }
    }

    document.body.style.overflow = 'hidden';
    setTimeout(updatePreloader, 200);

    // ===== CUSTOM CURSOR =====
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');
    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;

    if (cursorDot && cursorOutline) {
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = mouseX + 'px';
            cursorDot.style.top = mouseY + 'px';
        });

        function animateCursorOutline() {
            outlineX += (mouseX - outlineX) * 0.12;
            outlineY += (mouseY - outlineY) * 0.12;
            cursorOutline.style.left = outlineX + 'px';
            cursorOutline.style.top = outlineY + 'px';
            requestAnimationFrame(animateCursorOutline);
        }
        animateCursorOutline();

        // Hover effects for interactive elements
        const interactiveElements = document.querySelectorAll(
            'a, button, .btn, .magnetic, .project-card, .tech-tag, .skill-item, .stat-card'
        );

        interactiveElements.forEach((el) => {
            el.addEventListener('mouseenter', () => {
                cursorDot.classList.add('hovering');
                cursorOutline.classList.add('hovering');
            });
            el.addEventListener('mouseleave', () => {
                cursorDot.classList.remove('hovering');
                cursorOutline.classList.remove('hovering');
            });
        });
    }

    // ===== MAGNETIC BUTTONS =====
    const magneticElements = document.querySelectorAll('.magnetic');

    magneticElements.forEach((el) => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = 'translate(0, 0)';
        });
    });

    // ===== NAVIGATION =====
    const nav = document.getElementById('nav');
    const navMenuBtn = document.getElementById('nav-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const navLinks = document.querySelectorAll('.nav-link');
    let lastScroll = 0;

    // Scroll-based nav styling
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        if (currentScroll > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        lastScroll = currentScroll;

        // Active section highlighting
        updateActiveNavLink();
    });

    function updateActiveNavLink() {
        const sections = document.querySelectorAll('.section, .hero');
        let currentSection = '';

        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 200;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    }

    // Mobile menu toggle
    if (navMenuBtn && mobileMenu) {
        navMenuBtn.addEventListener('click', () => {
            navMenuBtn.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        mobileLinks.forEach((link) => {
            link.addEventListener('click', () => {
                navMenuBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ===== SMOOTH SCROLL =====
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth',
                });
            }
        });
    });

    // ===== REVEAL ON SCROLL =====
    function initRevealAnimations() {
        const revealElements = document.querySelectorAll('.reveal');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const delay = parseFloat(entry.target.dataset.delay || 0);
                        setTimeout(() => {
                            entry.target.classList.add('visible');
                        }, delay * 1000);
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -60px 0px',
            }
        );

        revealElements.forEach((el) => observer.observe(el));
    }

    // ===== COUNTER ANIMATION =====
    function animateCounters() {
        const counters = document.querySelectorAll('[data-count]');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const target = parseInt(entry.target.dataset.count);
                        const duration = 2000;
                        const startTime = performance.now();

                        function updateCount(currentTime) {
                            const elapsed = currentTime - startTime;
                            const progress = Math.min(elapsed / duration, 1);
                            const eased = 1 - Math.pow(1 - progress, 4); // ease-out-quart
                            const current = Math.round(eased * target);
                            entry.target.textContent = current + '+';

                            if (progress < 1) {
                                requestAnimationFrame(updateCount);
                            }
                        }

                        requestAnimationFrame(updateCount);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );

        counters.forEach((counter) => observer.observe(counter));
    }

    animateCounters();

    // ===== PARALLAX ORBS =====
    const orbs = document.querySelectorAll('.hero-gradient-orb');

    if (orbs.length > 0) {
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;

            orbs.forEach((orb, i) => {
                const speed = (i + 1) * 15;
                orb.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
            });
        });
    }

    // ===== HERO TEXT ANIMATION =====
    window.addEventListener('load', () => {
        const heroLines = document.querySelectorAll('.hero-line-inner');
        heroLines.forEach((line, i) => {
            setTimeout(() => {
                line.style.animation = `slideUp 0.8s ${0.3 + i * 0.15}s var(--ease-out-expo, cubic-bezier(0.16, 1, 0.3, 1)) forwards`;
            }, 100);
        });
    });

    // Add the slideUp keyframe
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        .hero-line-inner {
            display: inline-block;
            transform: translateY(110%);
            opacity: 0;
        }
        @keyframes slideUp {
            from {
                transform: translateY(110%);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(styleSheet);

    // ===== TILT EFFECT ON PROJECT CARDS =====
    const projectVisuals = document.querySelectorAll('.project-visual');

    projectVisuals.forEach((visual) => {
        visual.addEventListener('mousemove', (e) => {
            const rect = visual.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            const tiltX = (y - 0.5) * 8;
            const tiltY = (x - 0.5) * -8;

            visual.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-8px)`;
        });

        visual.addEventListener('mouseleave', () => {
            visual.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ===== STAGGERED SKILL ITEM ANIMATION =====
    const skillCategories = document.querySelectorAll('.skill-category');

    skillCategories.forEach((category) => {
        const items = category.querySelectorAll('.skill-item');
        items.forEach((item, i) => {
            item.style.transitionDelay = `${i * 0.05}s`;
        });
    });

    // ===== MARQUEE PAUSE ON HOVER =====
    const marqueeTrack = document.querySelector('.marquee-track');
    if (marqueeTrack) {
        marqueeTrack.addEventListener('mouseenter', () => {
            marqueeTrack.style.animationPlayState = 'paused';
        });
        marqueeTrack.addEventListener('mouseleave', () => {
            marqueeTrack.style.animationPlayState = 'running';
        });
    }

})();
