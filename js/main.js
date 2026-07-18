// ===== DOM CONTENT LOADED =====
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initSearchTabs();
    initAuthModals();
    initScrollToTop();
    initNewsletterForm();
    initContactForm();
    initBookingForm();
    initPackageFilters();
    initFormValidation();
});

// ===== NAVIGATION =====
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('nav');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            nav.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
                nav.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    }

    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            hamburger?.classList.remove('active');
        });
    });
}

// ===== SEARCH TABS =====
function initSearchTabs() {
    const tabs = document.querySelectorAll('.search-tab');
    const tabContents = {
        'flights': `
            <div class="search-form">
                <div class="form-group">
                    <label>From</label>
                    <input type="text" placeholder="City or Airport">
                </div>
                <div class="form-group">
                    <label>To</label>
                    <input type="text" placeholder="City or Airport">
                </div>
                <div class="form-group">
                    <label>Departure</label>
                    <input type="date">
                </div>
                <div class="form-group">
                    <label>Passengers</label>
                    <select>
                        <option>1 Adult</option>
                        <option>2 Adults</option>
                        <option>3 Adults</option>
                        <option>Family (2+2)</option>
                    </select>
                </div>
                <button class="search-btn">Search Flights</button>
            </div>
        `,
        'hotels': `
            <div class="search-form">
                <div class="form-group">
                    <label>Destination</label>
                    <input type="text" placeholder="City or Hotel">
                </div>
                <div class="form-group">
                    <label>Check-in</label>
                    <input type="date">
                </div>
                <div class="form-group">
                    <label>Check-out</label>
                    <input type="date">
                </div>
                <div class="form-group">
                    <label>Guests</label>
                    <select>
                        <option>1 Room, 1 Guest</option>
                        <option>1 Room, 2 Guests</option>
                        <option>2 Rooms, 4 Guests</option>
                    </select>
                </div>
                <button class="search-btn">Search Hotels</button>
            </div>
        `,
        'cars': `
            <div class="search-form">
                <div class="form-group">
                    <label>Pick-up Location</label>
                    <input type="text" placeholder="Airport or City">
                </div>
                <div class="form-group">
                    <label>Pick-up Date</label>
                    <input type="date">
                </div>
                <div class="form-group">
                    <label>Drop-off Date</label>
                    <input type="date">
                </div>
                <div class="form-group">
                    <label>Car Type</label>
                    <select>
                        <option>Economy</option>
                        <option>SUV</option>
                        <option>Luxury</option>
                        <option>VAN</option>
                    </select>
                </div>
                <button class="search-btn">Search Cars</button>
            </div>
        `,
        'packages': `
            <div class="search-form">
                <div class="form-group">
                    <label>Destination</label>
                    <input type="text" placeholder="Where to?">
                </div>
                <div class="form-group">
                    <label>Travel Type</label>
                    <select>
                        <option>All Packages</option>
                        <option>Domestic</option>
                        <option>International</option>
                        <option>Adventure</option>
                        <option>Romantic</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Budget</label>
                    <select>
                        <option>Any Budget</option>
                        <option>Under $1000</option>
                        <option>$1000 - $3000</option>
                        <option>$3000+</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Duration</label>
                    <select>
                        <option>Any Duration</option>
                        <option>1-3 Days</option>
                        <option>4-7 Days</option>
                        <option>7+ Days</option>
                    </select>
                </div>
                <button class="search-btn">Find Packages</button>
            </div>
        `
    };

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const searchForm = document.querySelector('.search-bar .search-form');
            const tabName = tab.dataset.tab;
            if (searchForm && tabContents[tabName]) {
                searchForm.outerHTML = tabContents[tabName];
            }
        });
    });
}

// ===== AUTH MODALS =====
function initAuthModals() {
    const loginBtn = document.querySelector('[data-modal="login"]');
    const signupBtn = document.querySelector('[data-modal="signup"]');
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');

    function openModal(modal) {
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeModal(modal) {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    loginBtn?.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(loginModal);
    });

    signupBtn?.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(signupModal);
    });

    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => {
            closeModal(btn.closest('.modal-overlay'));
        });
    });

    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal(overlay);
        });
    });

    document.querySelectorAll('[data-switch]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.dataset.switch;
            closeModal(loginModal);
            closeModal(signupModal);
            setTimeout(() => {
                if (target === 'login') openModal(loginModal);
                if (target === 'signup') openModal(signupModal);
            }, 200);
        });
    });

    document.querySelectorAll('.modal form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            closeModal(loginModal);
            closeModal(signupModal);
            showToast('Success! You are now logged in.', 'success');
        });
    });
}

// ===== SCROLL TO TOP =====
function initScrollToTop() {
    const scrollTopBtn = document.querySelector('.scroll-top');

    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

// ===== NEWSLETTER =====
function initNewsletterForm() {
    const form = document.querySelector('.newsletter-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = form.querySelector('input').value;
            if (email && email.includes('@')) {
                form.querySelector('input').value = '';
                showToast('Thank you for subscribing!', 'success');
            } else {
                showToast('Please enter a valid email.', 'error');
            }
        });
    }
}

// ===== CONTACT FORM =====
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = form.querySelector('[name="name"]')?.value;
            const email = form.querySelector('[name="email"]')?.value;
            const message = form.querySelector('[name="message"]')?.value;

            if (name && email && message) {
                form.reset();
                showToast('Message sent successfully! We will get back to you soon.', 'success');
            } else {
                showToast('Please fill in all required fields.', 'error');
            }
        });
    }
}

// ===== BOOKING FORM =====
function initBookingForm() {
    const form = document.getElementById('bookingForm');
    if (form) {
        const dateInput = document.getElementById('checkin');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
        }

        const paymentMethods = document.querySelectorAll('.payment-method');
        paymentMethods.forEach(method => {
            method.addEventListener('click', () => {
                paymentMethods.forEach(m => m.classList.remove('active'));
                method.classList.add('active');
            });
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            let isValid = true;

            form.querySelectorAll('[required]').forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'var(--error)';
                } else {
                    input.style.borderColor = '';
                }
            });

            if (isValid) {
                showToast('Booking request submitted! Our team will contact you shortly.', 'success');
                form.reset();
            } else {
                showToast('Please fill in all required fields.', 'error');
            }
        });
    }
}

// ===== PACKAGE FILTERS =====
function initPackageFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const packages = document.querySelectorAll('.package-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            packages.forEach(pkg => {
                if (filter === 'all' || pkg.dataset.category === filter) {
                    pkg.style.display = '';
                    pkg.style.animation = 'fadeIn 0.5s ease';
                } else {
                    pkg.style.display = 'none';
                }
            });
        });
    });
}

// ===== FORM VALIDATION =====
function initFormValidation() {
    const inputs = document.querySelectorAll('input[type="email"]');
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            if (input.value && !input.value.includes('@')) {
                input.style.borderColor = 'var(--error)';
            } else {
                input.style.borderColor = '';
            }
        });
    });

    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', () => {
            input.value = input.value.replace(/[^0-9+\-\s()]/g, '');
        });
    });
}

// ===== TOAST NOTIFICATION =====
function showToast(message, type = 'success') {
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span>${type === 'success' ? '✓' : '✕'}</span>
        <span>${message}</span>
    `;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
