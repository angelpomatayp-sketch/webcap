// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll) with custom settings
    initializeAnimations();

    // Initialize smooth scrolling
    initializeSmoothScrolling();

    // Initialize navbar behavior
    initializeNavbar();

    // Initialize modals with enhanced functionality
    initializeModals();

    // Handle form submissions with validation
    initializeForms();

    // Initialize custom cursor effect for hero section
    initializeHeroInteraction();

    // Initialize counters for numbers
    initializeCounters();

    // Initialize service card hover effects
    initializeServiceCards();

    // Initialize client logo interactions
    initializeClientLogos();

    // Add parallax effect to hero section
    initializeParallax();

});

// Smooth scrolling implementation
function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('data-bs-toggle') === 'modal') return;

            e.preventDefault();

            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }

            // Get the target section
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(navLink => {
                    navLink.classList.remove('active');
                });
                this.classList.add('active');

                // Smooth scroll to target with offset for navbar
                window.scrollTo({
                    top: targetElement.offsetTop - 90,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Enhanced navbar behavior
function initializeNavbar() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTopBtn = document.getElementById('back-to-top');
    const mainHeader = document.querySelector('.main-header');
    const topBar = document.querySelector('.top-bar');

    // Back to top click handler
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Navbar scroll transition
    window.addEventListener('scroll', function() {
        updateNavbarCompactState();

        // Back to top button visibility
        if (backToTopBtn) {
            if (window.scrollY > 350) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }

        // Update active nav link based on scroll position
        updateActiveNavLink();
    });

    // Set active nav link on page load
    updateNavbarCompactState();
    updateActiveNavLink();

    function updateNavbarCompactState() {
        if (!navbar) return;

        const compactThreshold = (topBar?.offsetHeight || 0) + (mainHeader?.offsetHeight || 0) - 20;
        navbar.classList.toggle('navbar-scrolled', window.scrollY >= compactThreshold);
    }

    // Function to update active nav link based on scroll position
    function updateActiveNavLink() {
        const scrollPosition = window.scrollY + 100; // Offset for navbar height

        // Find the current section
        document.querySelectorAll('section').forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remove active class from all nav links
                navLinks.forEach(link => link.classList.remove('active'));

                // Add active class to current section's nav link
                const currentLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (currentLink) currentLink.classList.add('active');
            }
        });
    }
}

// Enhanced modal functionality
function initializeModals() {
    let modalScrollY = 0;
    document.querySelectorAll('[data-bs-target="#documentsModal"], [data-bs-target="#complaintsModal"]').forEach(trigger => {
        trigger.addEventListener('click', function(e) {
            e.preventDefault();
            modalScrollY = window.scrollY;
            const modalEl = document.querySelector(this.getAttribute('data-bs-target'));
            if (modalEl) {
                bootstrap.Modal.getOrCreateInstance(modalEl, {
                    backdrop: true,
                    keyboard: true,
                    focus: false
                }).show();
            }
            setTimeout(() => window.scrollTo(0, modalScrollY), 0);
            setTimeout(() => window.scrollTo(0, modalScrollY), 250);
            setTimeout(() => window.scrollTo(0, modalScrollY), 700);
        });
    });

    document.querySelectorAll('#documentsModal, #complaintsModal').forEach(modal => {
        modal.addEventListener('shown.bs.modal', function() {
            window.scrollTo(0, modalScrollY);
        });
    });

    // Service modals
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            const modalId = this.getAttribute('data-bs-target');
            const modal = new bootstrap.Modal(document.querySelector(modalId));
            modal.show();
        });
    });

    // Ensure links inside cards don't trigger the parent click event
    document.querySelectorAll('.service-card a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    });

    // Simplify modal close handling - use native Bootstrap 5 approach
    document.querySelectorAll('.btn-close').forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                const bsModal = bootstrap.Modal.getInstance(modal);
                if (bsModal) {
                    bsModal.hide();
                }

                // Ensure modal cleanup happens after animation
                setTimeout(() => {
                    if (document.body.classList.contains('modal-open') && !document.querySelector('.modal.show')) {
                        document.body.classList.remove('modal-open');
                        document.body.style.overflow = '';
                        document.body.style.paddingRight = '';

                        // Remove any lingering backdrops
                        document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
                            backdrop.remove();
                        });
                    }
                }, 300);
            }
        });
    });

    // Fix for footer buttons in modals
    document.querySelectorAll('.modal .btn-secondary, .modal .btn-primary[data-bs-dismiss="modal"]').forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                const bsModal = bootstrap.Modal.getInstance(modal);
                if (bsModal) {
                    bsModal.hide();
                }

                // Same cleanup as above
                setTimeout(() => {
                    if (document.body.classList.contains('modal-open') && !document.querySelector('.modal.show')) {
                        document.body.classList.remove('modal-open');
                        document.body.style.overflow = '';
                        document.body.style.paddingRight = '';

                        document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
                            backdrop.remove();
                        });
                    }
                }, 300);
            }
        });
    });

    // Enhance modal animations with proper handling
    document.querySelectorAll('.modal').forEach(modal => {
        // Get modal dialog element
        const dialog = modal.querySelector('.modal-dialog');

        // Add animation classes
        dialog.classList.add('animate__animated');

        // On show event - advanced animation
        modal.addEventListener('show.bs.modal', function() {
            // Remove any existing animation classes
            dialog.classList.remove(
                'animate__fadeOutDown', 'animate__fadeOutUp',
                'animate__bounceOut', 'animate__zoomOut'
            );

            // Apply random entrance animation
            const entranceAnimations = [
                'animate__zoomIn',
                'animate__bounceIn',
                'animate__fadeInDown',
                'animate__fadeInUp'
            ];
            const randomEntrance = entranceAnimations[Math.floor(Math.random() * entranceAnimations.length)];

            dialog.classList.add(randomEntrance);
            dialog.style.animationDuration = '0.5s';
        });

        // On hide event - smooth exit animation
        modal.addEventListener('hide.bs.modal', function() {
            // Remove entrance animations
            dialog.classList.remove(
                'animate__zoomIn', 'animate__bounceIn',
                'animate__fadeInDown', 'animate__fadeInUp'
            );

            // Apply exit animation (fixed to ensure reliability)
            dialog.classList.add('animate__fadeOutUp');
            dialog.style.animationDuration = '0.3s'; // Slightly faster exit
        });

        // Clean up classes after modal is fully hidden
        modal.addEventListener('hidden.bs.modal', function() {
            dialog.classList.remove(
                'animate__zoomIn', 'animate__bounceIn',
                'animate__fadeInDown', 'animate__fadeInUp',
                'animate__fadeOutDown', 'animate__fadeOutUp',
                'animate__bounceOut', 'animate__zoomOut'
            );

            // Make sure body is scrollable
            if (!document.querySelector('.modal.show')) {
                document.body.classList.remove('modal-open');
                document.body.style.overflow = '';
                document.body.style.paddingRight = '';

                // Remove any left-over backdrops
                document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
                    backdrop.remove();
                });
            }
        });
    });

    // Specific handler for clientModal4
    document.querySelectorAll('[data-bs-target="#clientModal4"]').forEach(trigger => {
        trigger.addEventListener('click', function() {
            // Ensure any previous modal artifacts are cleaned up
            document.body.classList.remove('modal-open');
            document.body.style.overflow = '';
            document.body.style.paddingRight = '';

            const backdrops = document.querySelectorAll('.modal-backdrop');
            backdrops.forEach(backdrop => backdrop.remove());

            // Get the modal element
            const modalEl = document.querySelector('#clientModal4');

            // Initialize and show the modal using Bootstrap
            const modal = new bootstrap.Modal(modalEl, {
                backdrop: true,
                keyboard: true,
                focus: true
            });

            modal.show();
        });
    });
}

// Form handling with validation
function initializeForms() {
    // Contact form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            if (validateForm(this)) {
                const submitButton = this.querySelector('button[type="submit"]');
                const originalButtonContent = submitButton ? submitButton.innerHTML : '';
                const formData = new FormData(this);

                if (submitButton) {
                    submitButton.disabled = true;
                    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Enviando...';
                }

                try {
                    const response = await fetch(this.action, {
                        method: this.method || 'POST',
                        body: formData,
                        headers: {
                            'Accept': 'application/json'
                        }
                    });

                    const result = await response.json().catch(() => ({
                        ok: false,
                        message: 'No se pudo procesar la respuesta del servidor.'
                    }));

                    if (!response.ok || !result.ok) {
                        throw new Error(result.message || 'No se pudo enviar el mensaje.');
                    }

                    createToast('Mensaje enviado', 'Nos pondremos en contacto con usted pronto.', 'success');
                    this.reset();
                    this.querySelectorAll('.is-valid').forEach(input => input.classList.remove('is-valid'));
                } catch (error) {
                    createToast('No se pudo enviar', error.message || 'Inténtelo nuevamente en unos minutos.', 'error');
                } finally {
                    if (submitButton) {
                        submitButton.disabled = false;
                        submitButton.innerHTML = originalButtonContent;
                    }
                }
            }
        });
    }

    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get email input
            const emailInput = this.querySelector('input[type="email"]');

            if (emailInput.value.trim() !== '' && validateEmail(emailInput.value)) {
                // Create a success toast notification
                createToast('Suscripción realizada', 'Recibirá nuestras novedades pronto.', 'success');
                this.reset();
            } else {
                // Create an error toast notification
                createToast('Correo no válido', 'Ingrese una dirección de correo electrónico válida.', 'error');
            }
        });
    }

    // Form validation function
    function validateForm(form) {
        let isValid = true;
        const inputs = form.querySelectorAll('input, textarea');

        inputs.forEach(input => {
            if (input.hasAttribute('required') && input.value.trim() === '') {
                isValid = false;
                input.classList.add('is-invalid');

                // Create error message if it doesn't exist
                if (!input.nextElementSibling || !input.nextElementSibling.classList.contains('invalid-feedback')) {
                    const errorMessage = document.createElement('div');
                    errorMessage.className = 'invalid-feedback';
                    errorMessage.textContent = 'Este campo es obligatorio';
                    input.insertAdjacentElement('afterend', errorMessage);
                }
            } else if (input.type === 'email' && input.value.trim() !== '' && !validateEmail(input.value)) {
                isValid = false;
                input.classList.add('is-invalid');

                // Create error message for invalid email
                if (!input.nextElementSibling || !input.nextElementSibling.classList.contains('invalid-feedback')) {
                    const errorMessage = document.createElement('div');
                    errorMessage.className = 'invalid-feedback';
                    errorMessage.textContent = 'Ingrese una dirección de correo electrónico válida';
                    input.insertAdjacentElement('afterend', errorMessage);
                }
            } else {
                input.classList.remove('is-invalid');
                input.classList.add('is-valid');
            }

            // Remove invalid class when user starts typing
            input.addEventListener('input', function() {
                this.classList.remove('is-invalid');
            });
        });

        return isValid;
    }

    // Email validation function
    function validateEmail(email) {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    // Create toast notification function
    function createToast(title, message, type = 'info') {
        // Check if toast container exists, if not create it
        let toastContainer = document.querySelector('.toast-container');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
            document.body.appendChild(toastContainer);
        }

        // Create toast element
        const toastEl = document.createElement('div');
        toastEl.className = `toast align-items-center text-white bg-${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'primary'} border-0`;
        toastEl.setAttribute('role', 'alert');
        toastEl.setAttribute('aria-live', 'assertive');
        toastEl.setAttribute('aria-atomic', 'true');

        // Create toast content
        toastEl.innerHTML = `
            <div class="d-flex">
                <div class="toast-body">
                    <strong>${title}</strong><br>
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Cerrar"></button>
            </div>
        `;

        // Add toast to container
        toastContainer.appendChild(toastEl);

        // Initialize Bootstrap toast and show it
        const toast = new bootstrap.Toast(toastEl, { delay: 5000 });
        toast.show();

        // Remove toast from DOM after it's hidden
        toastEl.addEventListener('hidden.bs.toast', function() {
            toastEl.remove();
        });
    }
}

// Hero section interactive effects
function initializeHeroInteraction() {
    const heroContent = document.querySelector('.hero-content');
    const heroSection = document.querySelector('.hero-section');

    if (heroContent && heroSection) {
        // Parallax effect on mouse move
        heroSection.addEventListener('mousemove', function(e) {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            heroContent.style.transform = `perspective(1000px) rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });

        // Reset on mouse leave
        heroSection.addEventListener('mouseleave', function() {
            heroContent.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
        });
    }
}

// Number counter animation
function initializeCounters() {
    // Add this function to initialize number counters if you add statistics to your site
    const counters = document.querySelectorAll('.counter-value');
    let started = false;

    function startCounting() {
        if (started) return;

        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let currentCount = 0;

            const updateCounter = () => {
                currentCount += increment;
                if (currentCount < target) {
                    counter.textContent = Math.ceil(currentCount);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };

            updateCounter();
        });

        started = true;
    }

    // Start counting when the statistics section comes into view
    function checkIfCountersInView() {
        if (counters.length > 0) {
            const statisticsSection = counters[0].closest('section');
            if (statisticsSection) {
                const position = statisticsSection.getBoundingClientRect();
                if (position.top < window.innerHeight && position.bottom >= 0) {
                    startCounting();
                    window.removeEventListener('scroll', checkIfCountersInView);
                }
            }
        }
    }

    window.addEventListener('scroll', checkIfCountersInView);
    checkIfCountersInView(); // Check on page load
}

// Initialize animations
function initializeAnimations() {
    // First assign data-aos attributes, THEN init AOS so it observes them all
    document.querySelectorAll('.animate-on-scroll').forEach((element, index) => {
        if (!element.hasAttribute('data-aos')) {
            let animation = 'fade-up';
            if (element.classList.contains('slide-in-left')) animation = 'fade-left';
            else if (element.classList.contains('slide-in-right')) animation = 'fade-right';
            else if (element.classList.contains('stagger-children')) animation = 'zoom-in-up';
            element.setAttribute('data-aos', animation);

            if (element.closest('.row') && !element.classList.contains('stagger-children')) {
                const delay = (index % 3) * 100;
                if (delay > 0) element.setAttribute('data-aos-delay', delay.toString());
            }
        }
    });

    document.querySelectorAll('.section-title:not([data-aos])').forEach(title => {
        title.setAttribute('data-aos', 'fade-up');
        title.setAttribute('data-aos-duration', '600');
    });

    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 800, easing: 'ease-in-out', once: true, offset: 60 });
    }

    // Reliable custom fallback — adds .animated to anything in or near the viewport
    function checkIfInView() {
        document.querySelectorAll('.animate-on-scroll:not(.animated)').forEach(element => {
            const rect = element.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.95 && rect.bottom >= 0) {
                if (element.classList.contains('stagger-children')) {
                    Array.from(element.children).forEach((child, i) => {
                        setTimeout(() => child.classList.add('animated'), 150 * i);
                    });
                }
                element.classList.add('animated');
            }
        });
    }

    // Throttled scroll handler
    let scrollTick = false;
    window.addEventListener('scroll', function() {
        if (!scrollTick) {
            scrollTick = true;
            requestAnimationFrame(function() {
                checkIfInView();
                scrollTick = false;
            });
        }
    });

    // Run immediately and again on full load
    checkIfInView();
    window.addEventListener('load', checkIfInView);

    // Hard fallback: after 1.5s force-reveal anything still hidden
    setTimeout(function() {
        document.querySelectorAll('.animate-on-scroll:not(.animated)').forEach(function(el) {
            el.classList.add('animated');
        });
    }, 1500);

    window.addEventListener('resize', function() {
        if (typeof AOS !== 'undefined') AOS.refresh();
        checkIfInView();
    });
}

// Service card hover effects with improved animations
function initializeServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        // Enhanced mouseenter effect
        card.addEventListener('mouseenter', function() {
            this.classList.add('active');

            // Add subtle pulse animation
            this.style.animation = 'pulse 0.5s';

            // Enhance icon
            const icon = this.querySelector('.icon-box i');
            if (icon) {
                icon.style.transform = 'scale(1.2) translateY(-5px)';
                icon.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            }

            // Enhance button
            const button = this.querySelector('.btn');
            if (button) {
                button.classList.add('animate__animated', 'animate__pulse');
            }
        });

        // Reset on mouseleave
        card.addEventListener('mouseleave', function() {
            this.classList.remove('active');
            this.style.animation = '';

            // Reset icon
            const icon = this.querySelector('.icon-box i');
            if (icon) {
                icon.style.transform = '';
            }

            // Reset button
            const button = this.querySelector('.btn');
            if (button) {
                button.classList.remove('animate__animated', 'animate__pulse');
            }
        });
    });
}

// Initialize client logo interactions with improved animations
function initializeClientLogos() {
    const clientLogos = document.querySelectorAll('.client-logo');

    clientLogos.forEach(logo => {
        logo.addEventListener('mouseenter', function() {
            this.classList.add('hovered');

            // Add bounce effect to logo
            const img = this.querySelector('img');
            if (img) {
                img.classList.add('animate__animated', 'animate__pulse');
                img.style.animationDuration = '0.8s';
            }
        });

        logo.addEventListener('mouseleave', function() {
            this.classList.remove('hovered');

            // Remove animation classes
            const img = this.querySelector('img');
            if (img) {
                img.classList.remove('animate__animated', 'animate__pulse');
            }
        });
    });
}

// Initialize parallax effect with improved smoothness
function initializeParallax() {
    const heroSection = document.querySelector('.hero-section');
    const heroContent = document.querySelector('.hero-content');

    if (heroSection) {
        window.addEventListener('scroll', function() {
            const scrollPosition = window.scrollY;
            const heroHeight = heroSection.offsetHeight;

            if (scrollPosition <= heroHeight) {
                // Smoother parallax effect with cubic-bezier easing
                const parallaxOffset = scrollPosition * 0.3;
                heroSection.style.backgroundPositionY = `-${parallaxOffset}px`;

                // Add content movement for enhanced parallax effect
                if (heroContent) {
                    const contentOffset = scrollPosition * 0.1;
                    heroContent.style.transform = `translateY(${contentOffset}px)`;
                    heroContent.style.opacity = 1 - (scrollPosition / (heroHeight * 0.8));
                }
            }
        });
    }
}

// Portfolio filter
function initializePortfolioFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = Array.from(document.querySelectorAll('.portfolio-item'));
    const loadMoreBtn = document.getElementById('load-more-projects');
    const initialLimit = 6;
    const batchSize = 6;
    let activeFilter = 'all';
    let visibleLimit = initialLimit;

    if (filterBtns.length === 0) return;

    function getFilteredItems() {
        return portfolioItems.filter(item => {
            const category = item.getAttribute('data-category');
            return activeFilter === 'all' || category === activeFilter;
        });
    }

    function renderPortfolio() {
        const filteredItems = getFilteredItems();
        const limit = activeFilter === 'all' ? visibleLimit : filteredItems.length;

        portfolioItems.forEach(item => {
            item.classList.remove('visible');
            item.style.display = 'none';
        });

        filteredItems.slice(0, limit).forEach(item => {
            item.style.display = '';
            requestAnimationFrame(() => item.classList.add('visible'));
        });

        if (loadMoreBtn) {
            const hasMore = activeFilter === 'all' && filteredItems.length > visibleLimit;
            loadMoreBtn.classList.toggle('d-none', !hasMore);
        }
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            activeFilter = this.getAttribute('data-filter');
            visibleLimit = initialLimit;

            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            renderPortfolio();
        });
    });

    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            visibleLimit += batchSize;
            renderPortfolio();
        });
    }

    renderPortfolio();
}

// Function to clean up any modal issues
function cleanupModalIssues() {
    // Check if body has modal-open class but no visible modals
    const openModals = document.querySelectorAll('.modal.show');
    if (openModals.length === 0 && (document.body.classList.contains('modal-open') || document.querySelector('.modal-backdrop'))) {
        console.log('Fixing stuck modal-open state');
        document.body.classList.remove('modal-open');
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';

        // Remove any lingering backdrops
        const backdrops = document.querySelectorAll('.modal-backdrop');
        backdrops.forEach(backdrop => backdrop.remove());
    }

    // Check if there are modals with unexpected issues
    document.querySelectorAll('.modal').forEach(modal => {
        if (!modal.classList.contains('show') && modal.style.display === 'block') {
            // This is a stuck modal - force close it
            modal.style.display = 'none';
            modal.setAttribute('aria-hidden', 'true');
            modal.removeAttribute('aria-modal');
            modal.removeAttribute('role');

            // Make sure the body is scrollable
            document.body.classList.remove('modal-open');
            document.body.style.overflow = '';
            document.body.style.paddingRight = '';
        }
    });
}

// Document ready function
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initializeSmoothScrolling();
    initializeNavbar();
    initializeModals();
    initializeForms();
    initializeAnimations();
    initializeHeroInteraction();
    initializeCounters();
    initializeServiceCards();
    initializeClientLogos();
    initializeParallax();
    initializePortfolioFilter();

    // Hide loading screen when page is fully loaded
    window.addEventListener('load', function() {
        const loadingScreen = document.querySelector('.loading-screen');
        if (loadingScreen) {
            setTimeout(() => {
                document.body.classList.add('loaded');
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 650);
            }, 1250);
        }
    });

    // Add a periodic check for modal issues - run more frequently
    setInterval(cleanupModalIssues, 500);

    // Add a global click handler as a last resort for modal issues
    document.addEventListener('click', function() {
        setTimeout(cleanupModalIssues, 100);
    });

    // Add specific escape key handler for modals
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            setTimeout(cleanupModalIssues, 100);
        }
    });
});
