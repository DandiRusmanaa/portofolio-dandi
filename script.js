document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('header');
    const navbar = document.getElementById('navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const themeToggle = document.querySelector('.theme-toggle');
    const navLinks = document.querySelectorAll('.nav-link:not(.dropdown-toggle)');
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    const notificationBell = document.querySelector('.notification-bell');

    // 1. Menu toggle untuk mobile
    menuToggle.addEventListener('click', function() {
        const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!expanded));
        navbar.classList.toggle('open');
    });

    // 2. Tutup menu saat nav link diklik
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // 3. Dropdown menu mobile/desktop toggle
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const dropdown = this.parentElement;
                dropdown.classList.toggle('active');
            }
        });
    });

    // 4. Highlight nav saat scroll ke section
    const sections = document.querySelectorAll('main section, .hero');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(a => a.classList.remove('active'));
                const activeLink = document.querySelector(`a[href="#${id}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }, { threshold: 0.3 });

    sections.forEach(section => observer.observe(section));

    // 5. Header compact on scroll
    let lastScrollY = 0;
    const onScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScrollY = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // 6. Dark mode toggle
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        header.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        header.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDark);
        themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });

    // 7. Search functionality
    searchBtn.addEventListener('click', () => {
        const query = searchInput.value.trim();
        if (query) {
            console.log('Search query:', query);
            // Bisa tambahkan filter atau scroll ke section tertentu
            searchInput.value = '';
        }
    });

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });

    // 8. Notification bell click
    notificationBell.addEventListener('click', () => {
        console.log('Notifications opened');
        // Bisa tambahkan notification dropdown/modal di sini
        notificationBell.classList.toggle('active');
    });

    // 9. Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-dropdown') && !e.target.closest('.search-bar')) {
            document.querySelectorAll('.nav-dropdown.active').forEach(d => d.classList.remove('active'));
        }
    });

    // 10. Lightbox untuk logo/foto
    const lightboxOverlay = document.querySelector('.lightbox-overlay');
    const lightboxImg = lightboxOverlay && lightboxOverlay.querySelector('.lightbox-img');
    const lightboxCaption = lightboxOverlay && lightboxOverlay.querySelector('.lightbox-caption');
    const lightboxClose = lightboxOverlay && lightboxOverlay.querySelector('.lightbox-close');
    const lightboxTriggers = document.querySelectorAll('.lightbox-trigger');

    function openLightbox(srcEl) {
        if (!lightboxOverlay) return;
        lightboxImg.src = srcEl.src;
        lightboxImg.alt = srcEl.alt || '';
        lightboxCaption.textContent = srcEl.alt || '';
        lightboxOverlay.classList.add('open');
        lightboxOverlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        lightboxClose.focus();
    }

    function closeLightbox() {
        if (!lightboxOverlay) return;
        lightboxOverlay.classList.remove('open');
        lightboxOverlay.setAttribute('aria-hidden', 'true');
        lightboxImg.src = '';
        lightboxCaption.textContent = '';
        document.body.style.overflow = '';
    }

    lightboxTriggers.forEach(t => {
        t.addEventListener('click', () => openLightbox(t));
        t.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(t);
            }
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    if (lightboxOverlay) {
        lightboxOverlay.addEventListener('click', (e) => {
            if (e.target === lightboxOverlay) closeLightbox();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightboxOverlay && lightboxOverlay.classList.contains('open')) closeLightbox();
    });
});
