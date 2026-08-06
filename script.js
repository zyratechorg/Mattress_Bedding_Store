// ==========================================================================
// 1. Core Utilities (Theme, RTL, Mobile Nav, Password Toggles)
// ==========================================================================
function toggleTheme() {
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.remove('dark');
        localStorage.theme = 'light';
    } else {
        document.documentElement.classList.add('dark');
        localStorage.theme = 'dark';
    }
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const overlay = document.getElementById('mobile-overlay');
    if (!menu || !overlay) return;
    
    if (menu.classList.contains('-translate-x-full')) {
        menu.classList.remove('-translate-x-full');
        overlay.classList.remove('hidden');
    } else {
        menu.classList.add('-translate-x-full');
        overlay.classList.add('hidden');
    }
}

function highlightActiveNav() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('text-orange-600', 'dark:text-orange-400', 'font-semibold');
            link.classList.remove('text-gray-600', 'dark:text-gray-300', 'text-gray-700', 'dark:text-gray-200');
        }
    });
}

function toggleRTL() {
    const html = document.documentElement;
    const isRTL = html.getAttribute('dir') === 'rtl';
    if (isRTL) {
        html.removeAttribute('dir');
        localStorage.rtl = 'ltr';
    } else {
        html.setAttribute('dir', 'rtl');
        localStorage.rtl = 'rtl';
    }
    document.querySelectorAll('.rtl-icon-ltr, .rtl-icon-rtl').forEach(el => {
        el.classList.toggle('hidden');
    });
}

function togglePasswordVisibility(inputId, buttonEl) {
    const input = document.getElementById(inputId);
    const icon = buttonEl.querySelector('i');
    if (!input || !icon) return;
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// ==========================================================================
// 2. Global DOM Injections
// ==========================================================================
function injectGlobalAssets() {
    // 2.1 Scroll indicator
    if (!document.querySelector('.scroll-progress-bar')) {
        const bar = document.createElement('div');
        bar.className = 'scroll-progress-bar';
        document.body.appendChild(bar);
    }

    // 2.2 Scroll to Top indicator
    if (!document.querySelector('.scroll-to-top')) {
        const btn = document.createElement('button');
        btn.className = 'scroll-to-top';
        btn.setAttribute('aria-label', 'Scroll to Top');
        btn.innerHTML = '<i class="fa-solid fa-arrow-up text-lg"></i>';
        document.body.appendChild(btn);
        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 2.3 Noise Texture
    if (!document.querySelector('.noise-overlay')) {
        const noise = document.createElement('div');
        noise.className = 'noise-overlay';
        document.body.appendChild(noise);
    }

    // 2.4 Custom cursor (Desktop only)
    if (!document.querySelector('.custom-cursor') && window.innerWidth > 1024) {
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        const follower = document.createElement('div');
        follower.className = 'custom-cursor-follower';
        document.body.appendChild(cursor);
        document.body.appendChild(follower);
    }

    // 2.5 Loader Overlay
    if (!document.querySelector('.luxury-loader')) {
        const loader = document.createElement('div');
        loader.className = 'luxury-loader';
        loader.innerHTML = `
            <div class="loader-bg-ambient"></div>
            <div class="loader-logo" style="font-family: 'Playfair Display', serif; font-weight: 700; font-size: 3rem; letter-spacing: 0.1em; color: var(--color-text-primary);">SOMNUS</div>
            <div class="loader-progress-wrap">
                <div class="loader-progress"></div>
            </div>
        `;
        document.body.appendChild(loader);
    }
}

// ==========================================================================
// 3. Custom Cursor Coordination
// ==========================================================================
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;
let followerX = 0, followerY = 0;

function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.custom-cursor-follower');
    if (!cursor || !follower) return;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function loopCursor() {
        cursorX += (mouseX - cursorX) * 0.25;
        cursorY += (mouseY - cursorY) * 0.25;
        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;

        followerX += (mouseX - followerX) * 0.12;
        followerY += (mouseY - followerY) * 0.12;
        follower.style.left = `${followerX}px`;
        follower.style.top = `${followerY}px`;

        requestAnimationFrame(loopCursor);
    }
    requestAnimationFrame(loopCursor);

    const targetHovers = 'a, button, select, input, textarea, [role="button"], .product-card, .faq-card, .hover-card-glow, .hover-card-3d-tilt';
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest(targetHovers)) {
            cursor.classList.add('hovering');
            follower.classList.add('hovering');
        }
    });

    document.addEventListener('mouseout', (e) => {
        if (e.target.closest(targetHovers)) {
            cursor.classList.remove('hovering');
            follower.classList.remove('hovering');
        }
    });
}

// ==========================================================================
// 4. Unique Heading & Character Splitting Systems
// ==========================================================================
function splitTextElement(element) {
    if (!element || element.querySelector('.split-char')) return;
    const text = element.textContent.trim();
    element.innerHTML = '';
    
    const words = text.split(/\s+/);
    words.forEach((word, wIdx) => {
        const wordSpan = document.createElement('span');
        wordSpan.style.display = 'inline-block';
        wordSpan.style.whiteSpace = 'nowrap';
        
        const chars = Array.from(word);
        chars.forEach((char) => {
            const charSpan = document.createElement('span');
            charSpan.className = 'split-char';
            charSpan.textContent = char;
            wordSpan.appendChild(charSpan);
        });
        
        element.appendChild(wordSpan);
        if (wIdx < words.length - 1) {
            element.appendChild(document.createTextNode(' '));
        }
    });

    const chars = element.querySelectorAll('.split-char');
    chars.forEach((char, index) => {
        char.style.transitionDelay = `${index * 0.03}s`;
    });
}

// ==========================================================================
// 5. Dynamic Page-Wise Hero Animation Orchestration
// ==========================================================================
function orchestrateHeroAnimations() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    
    // Locate first section (Hero fold)
    const heroSection = document.querySelector('main section, body > section');
    if (!heroSection) return;

    // Locate core hero nodes inside the first section
    const heading = heroSection.querySelector('h1');
    const subtitle = heroSection.querySelector('p');
    const ctaContainer = heroSection.querySelector('div.flex, div.flex-row, div.grid');
    const ctaButtons = ctaContainer ? ctaContainer.querySelectorAll('a, button') : heroSection.querySelectorAll('a, button');
    const imageContainer = heroSection.querySelector('div.relative img, img')?.parentElement;
    
    // Inject background animations wrapper
    const bgContainer = document.createElement('div');
    bgContainer.className = 'absolute inset-0 -z-10 pointer-events-none overflow-hidden';
    heroSection.appendChild(bgContainer);

    if (path.includes('index.html')) {
        // --- 5.1 HOME PAGE HERO ANIMATION FORMULA ---
        if (heading) {
            heading.classList.add('hero-h1-home');
            splitTextElement(heading);
        }
        if (subtitle) subtitle.classList.add('hero-sub-home');
        ctaButtons.forEach(btn => btn.classList.add('hero-cta-home'));
        bgContainer.className += ' hero-bg-home';
        if (imageContainer) {
            imageContainer.classList.add('hero-img-home');
            imageContainer.setAttribute('data-animate', 'hero-img-home');
        }

    } else if (path.includes('home-2.html')) {
        // --- 5.2 PROMOTIONS HERO ANIMATION FORMULA ---
        if (heading) {
            const words = heading.textContent.trim().split(/\s+/);
            heading.innerHTML = words.map(w => `<span class="word-mask"><span class="word-rise">${w}</span></span>`).join(' ');
            heading.classList.add('hero-h1-promo');
        }
        if (subtitle) subtitle.classList.add('hero-sub-promo');
        ctaButtons.forEach(btn => btn.classList.add('hero-cta-promo'));
        bgContainer.className += ' hero-bg-promo';
        if (imageContainer) {
            imageContainer.classList.add('hero-img-promo');
            imageContainer.setAttribute('data-animate', 'hero-img-promo');
        }

    } else if (path.includes('about.html')) {
        // --- 5.3 ABOUT STORY HERO ANIMATION FORMULA ---
        if (heading) {
            heading.classList.add('hero-h1-about');
            splitTextElement(heading);
        }
        if (subtitle) {
            subtitle.classList.add('hero-sub-about');
            splitTextElement(subtitle);
        }
        ctaButtons.forEach(btn => btn.classList.add('hero-cta-about'));
        bgContainer.className += ' hero-bg-about';
        if (imageContainer) {
            imageContainer.classList.add('hero-img-about');
            imageContainer.setAttribute('data-animate', 'hero-img-about');
        }

    } else if (path.includes('services.html')) {
        // --- 5.4 SERVICES HERO ANIMATION FORMULA ---
        if (heading) {
            heading.classList.add('hero-h1-services');
            splitTextElement(heading);
        }
        if (subtitle) subtitle.classList.add('hero-sub-services');
        ctaButtons.forEach(btn => btn.classList.add('hero-cta-services'));
        bgContainer.className += ' hero-bg-services';
        if (imageContainer) {
            imageContainer.classList.add('hero-img-services');
            imageContainer.setAttribute('data-animate', 'hero-img-services');
        }

    } else if (path.includes('events.html')) {
        // --- 5.6 SHOWROOM BOOKINGS HERO ANIMATION FORMULA ---
        if (heading) {
            heading.classList.add('hero-h1-bookings');
            splitTextElement(heading);
        }
        if (subtitle) subtitle.classList.add('hero-sub-bookings');
        ctaButtons.forEach(btn => btn.classList.add('hero-cta-bookings'));
        bgContainer.className += ' hero-bg-bookings';
        if (imageContainer) {
            imageContainer.classList.add('hero-img-bookings');
            imageContainer.setAttribute('data-animate', 'hero-img-bookings');
        }

    } else {
        // --- 5.7 CONTACT / AUTH HERO ANIMATION FORMULA ---
        if (heading) heading.classList.add('hero-h1-contact');
        if (subtitle) subtitle.classList.add('hero-sub-contact');
        ctaButtons.forEach(btn => btn.classList.add('hero-cta-contact'));
        bgContainer.className += ' hero-bg-contact';
        if (imageContainer) {
            imageContainer.classList.add('hero-img-contact');
            imageContainer.setAttribute('data-animate', 'hero-img-contact');
        }
    }
}

// ==========================================================================
// 6. Section Entrance & Page-wise Animation triggers
// ==========================================================================
function triggerHeroReveal() {
    const heroSection = document.querySelector('main section, body > section');
    if (!heroSection) return;

    // Trigger reveal sequence for Hero fold
    setTimeout(() => {
        const elements = heroSection.querySelectorAll('.hero-h1-home, .hero-sub-home, .hero-cta-home, .hero-img-home, .hero-h1-promo, .hero-sub-promo, .hero-cta-promo, .hero-img-promo, .hero-h1-about, .hero-sub-about, .hero-cta-about, .hero-img-about, .hero-h1-services, .hero-sub-services, .hero-cta-services, .hero-img-services, .hero-h1-collection, .hero-sub-collection, .hero-cta-collection, .hero-img-collection, .hero-h1-bookings, .hero-sub-bookings, .hero-cta-bookings, .hero-img-bookings, .hero-h1-contact, .hero-sub-contact, .hero-cta-contact, .hero-img-contact');
        elements.forEach(el => {
            el.classList.add('is-visible');
        });
    }, 500);
}

// ==========================================================================
// 7. Interactive Features (3D card tilt, magnetic buttons, ripples)
// ==========================================================================
function initCardTiltEffect() {
    // Apply 3D tilt interaction to any product card
    const cards = document.querySelectorAll('.product-card, .hover-card-3d-tilt');
    cards.forEach(card => {
        card.classList.add('hover-card-3d-tilt');
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const xc = rect.width / 2;
            const yc = rect.height / 2;
            
            const rotateY = ((x - xc) / xc) * 8;
            const rotateX = -((y - yc) / yc) * 8;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });
}

function initMagneticAndRipples() {
    const items = document.querySelectorAll('.hero-cta-home, .hero-cta-promo, .hero-cta-about, .hero-cta-services, .hero-cta-collection, .hero-cta-bookings, .hero-cta-contact, button, header a, footer a');
    items.forEach(item => {
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            item.style.transform = `translate3d(${x * 0.3}px, ${y * 0.3}px, 0px)`;
        });

        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translate3d(0px, 0px, 0px)';
        });

        item.addEventListener('click', (e) => {
            const rect = item.getBoundingClientRect();
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = `${size}px`;
            
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            item.appendChild(ripple);
            setTimeout(() => ripple.remove(), 700);
        });
    });
}

// ==========================================================================
// 8. Count-Up stats, FAQ accordions, particles & slide cycles
// ==========================================================================
function initStatsCounter() {
    const stats = document.querySelectorAll('.count-stat, .trust-count');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const targetValStr = el.getAttribute('data-value') || el.textContent.trim().replace(/[^0-9]/g, '');
                const targetValue = parseInt(targetValStr, 10);
                if (isNaN(targetValue)) return;
                
                let start = 0;
                const duration = 2000;
                const startTime = performance.now();
                
                function count(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const easeVal = progress * (2 - progress);
                    const currentVal = Math.floor(easeVal * targetValue);
                    
                    if (el.textContent.includes('k') || el.textContent.includes('+')) {
                        el.textContent = `${currentVal}+`;
                    } else if (el.textContent.includes('%')) {
                        el.textContent = `${currentVal}%`;
                    } else {
                        el.textContent = currentVal.toLocaleString();
                    }
                    
                    if (progress < 1) {
                        requestAnimationFrame(count);
                    } else {
                        if (el.textContent.includes('k') || el.textContent.includes('+')) {
                            el.textContent = `${targetValue}k+`;
                        } else if (el.textContent.includes('%')) {
                            el.textContent = `${targetValue}%`;
                        } else {
                            el.textContent = targetValue.toLocaleString();
                        }
                    }
                }
                requestAnimationFrame(count);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(s => observer.observe(s));
}

function initFAQAccordions() {
    const items = document.querySelectorAll('.faq-card, .faq-item, [onclick*="toggleFAQ"], .cursor-pointer.group');
    items.forEach(card => {
        const header = card.querySelector('div.flex');
        const content = card.querySelector('p');
        const icon = card.querySelector('i.fa-chevron-down');
        if (!header || !content) return;
        
        card.classList.add('faq-card');
        icon?.classList.add('faq-icon');
        
        if (!content.parentElement.classList.contains('faq-content-wrap')) {
            const wrapper = document.createElement('div');
            wrapper.className = 'faq-content-wrap';
            content.parentNode.insertBefore(wrapper, content);
            wrapper.appendChild(content);
            content.classList.remove('hidden');
        }
        
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const isActive = card.classList.contains('active');
            
            document.querySelectorAll('.faq-card').forEach(c => c.classList.remove('active'));
            if (!isActive) {
                card.classList.add('active');
            }
        });
    });
}

function initTestimonialSlider() {
    const slides = document.querySelectorAll('.testimonial-slide, [class*="testimonial-card"]');
    if (slides.length <= 1) return;
    
    let activeIdx = 0;
    slides.forEach((s, i) => {
        s.classList.add('testimonial-slide');
        if (i === 0) s.classList.add('active');
    });

    setInterval(() => {
        slides[activeIdx].classList.remove('active');
        activeIdx = (activeIdx + 1) % slides.length;
        slides[activeIdx].classList.add('active');
    }, 5500);
}

// ==========================================================================
// 9. Initializer Boot Hook
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    // 9.1 Theme & RTL
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }

    if (localStorage.rtl === 'rtl') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.querySelectorAll('.rtl-icon-ltr').forEach(el => el.classList.add('hidden'));
        document.querySelectorAll('.rtl-icon-rtl').forEach(el => el.classList.remove('hidden'));
    }

    highlightActiveNav();

    // 9.2 Inject luxury components & coordinate page-wise hero config
    injectGlobalAssets();
    orchestrateHeroAnimations();
    initCustomCursor();
    
    // 9.3 Scroll hooks
    const progressBar = document.querySelector('.scroll-progress-bar');
    const scrollTopBtn = document.querySelector('.scroll-to-top');
    
    window.addEventListener('scroll', () => {
        const top = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        if (progressBar && docHeight > 0) {
            progressBar.style.width = `${(top / docHeight) * 100}%`;
        }
        if (scrollTopBtn) {
            if (top > 500) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        }
    }, { passive: true });

    // 9.4 Initialize custom micro-interactions
    initCardTiltEffect();
    initMagneticAndRipples();
    initStatsCounter();
    initFAQAccordions();
    initTestimonialSlider();

    // 9.5 Scroll Entrance intersection observer for non-hero elements
    const animatedEls = document.querySelectorAll('[data-animate]');
    if (animatedEls.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = parseInt(entry.target.getAttribute('data-delay') || '0', 10);
                    setTimeout(() => {
                        entry.target.classList.add('is-visible');
                    }, delay);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });
        
        animatedEls.forEach(el => {
            // Do not observe hero images; they are triggered by loader fade-out
            if (!el.classList.contains('hero-img-home') && 
                !el.classList.contains('hero-img-promo') && 
                !el.classList.contains('hero-img-about') && 
                !el.classList.contains('hero-img-services') && 
                !el.classList.contains('hero-img-collection') && 
                !el.classList.contains('hero-img-bookings') && 
                !el.classList.contains('hero-img-contact')) {
                observer.observe(el);
            }
        });
    }

    // 9.6 Loader Screen Control
    const progress = document.querySelector('.loader-progress');
    const loader = document.querySelector('.luxury-loader');
    if (progress && loader) {
        let pWidth = 0;
        const interval = setInterval(() => {
            pWidth += Math.random() * 15;
            if (pWidth >= 100) {
                pWidth = 100;
                clearInterval(interval);
                
                setTimeout(() => {
                    loader.classList.add('hidden');
                    setTimeout(() => loader.remove(), 1200);
                    
                    // Trigger hero transitions
                    triggerHeroReveal();
                }, 400);
            }
            progress.style.width = `${pWidth}%`;
        }, 100);
    } else {
        triggerHeroReveal();
    }
});
