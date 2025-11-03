// script.js

document.addEventListener('DOMContentLoaded', () => {
    // === 1. Element Selection & State ===
    const enContent = document.getElementById('english-content');
    const idContent = document.getElementById('indonesian-content');
    const footerEn = document.getElementById('footer-en'); // Tambah seleksi footer EN
    const footerId = document.getElementById('footer-id'); // Tambah seleksi footer ID
    const fadeElements = document.querySelectorAll('.fade-item');

    // Language Toggles (Desktop & Mobile)
    const langToggleDesktop = document.getElementById('lang-toggle-desktop');
    const langToggleMobile = document.getElementById('lang-toggle-mobile');

    // Mobile Menu Elements
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    // Desktop Navigation Links
    const navLinksDesktop = document.querySelectorAll('header nav.hidden a');
    // Mobile Navigation Links
    const navLinksMobile = mobileMenu.querySelectorAll('a');
    
    let isEnglish = true; 
    
    // === 2. Language Toggle Functionality ===

    // Data teks navigasi
    const navTexts = {
        en: ['Details', 'Guest Star', 'Posters'],
        id: ['Detail Acara', 'Bintang Tamu', 'Poster'],
    };

    const updateNavText = (isEng) => {
        const texts = isEng ? navTexts.en : navTexts.id;

        // Update Desktop Links
        navLinksDesktop.forEach((link, index) => {
            link.textContent = texts[index];
        });

        // Update Mobile Links
        navLinksMobile.forEach((link, index) => {
            // Pastikan tidak mengubah teks tombol language toggle
            if (index < texts.length) {
                link.textContent = texts[index];
            }
        });
    };

    const updateLanguageContent = (isEng) => {
        if (isEng) {
            enContent.classList.remove('hidden');
            idContent.classList.add('hidden');
            // KONTROL FOOTER
            if (footerEn) footerEn.classList.remove('hidden');
            if (footerId) footerId.classList.add('hidden');
        } else {
            enContent.classList.add('hidden');
            idContent.classList.remove('hidden');
            // KONTROL FOOTER
            if (footerEn) footerEn.classList.add('hidden');
            if (footerId) footerId.classList.remove('hidden');
        }
        
        const btnText = isEng ? 'EN / ID' : 'ID / EN';
        if (langToggleDesktop) langToggleDesktop.textContent = btnText;
        if (langToggleMobile) langToggleMobile.textContent = btnText;
        
        // Panggil fungsi pembaruan teks navigasi
        updateNavText(isEng);

        observeElements();
    };

    const toggleLanguage = () => {
        isEnglish = !isEnglish;
        updateLanguageContent(isEnglish);
        
        mobileMenu.classList.remove('open');
    };

    if (langToggleDesktop) langToggleDesktop.addEventListener('click', toggleLanguage);
    if (langToggleMobile) langToggleMobile.addEventListener('click', toggleLanguage);

    // === 3. Mobile Hamburger Menu Functionality ===
    const toggleMenu = () => {
        mobileMenu.classList.toggle('open');
    };
    
    if (hamburgerBtn) hamburgerBtn.addEventListener('click', toggleMenu);
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', toggleMenu);

    // === 4. Fade-In Animation Functionality (Unchanged) ===
    const fadeInObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null, 
        rootMargin: '0px',
        threshold: 0.1 
    });

    const observeElements = () => {
        fadeElements.forEach(el => fadeInObserver.unobserve(el));
        
        const activeContent = isEnglish ? enContent : idContent;
        const activeFadeItems = activeContent.querySelectorAll('.fade-item');
        
        activeFadeItems.forEach(el => fadeInObserver.observe(el));
    };
    
    // === 5. Countdown Timer Functionality (Unchanged) ===
    const targetDate = new Date("Dec 25, 2025 09:30:00").getTime();
    const countdownEnElement = document.getElementById('countdown-en');
    const countdownIdElement = document.getElementById('countdown-id');

    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        if (distance < 0) {
            clearInterval(countdownInterval);
            if (countdownEnElement) countdownEnElement.innerHTML = `<span class="text-primary-red">HAPPENING NOW!</span>`;
            if (countdownIdElement) countdownIdElement.innerHTML = `<span class="text-primary-red">SEDANG BERLANGSUNG!</span>`;
            return;
        }

        const formatSegment = (value, unit) => `<div class="text-center"><span class="block">${value}</span><span class="text-xs font-normal">${unit}</span></div>`;

        // English Format
        if (countdownEnElement) {
            countdownEnElement.innerHTML = `
                ${formatSegment(days, 'Days')}
                <div class="text-center"><span class="block">:</span></div>
                ${formatSegment(hours, 'Hrs')}
                <div class="text-center"><span class="block">:</span></div>
                ${formatSegment(minutes, 'Min')}
                <div class="text-center"><span class="block">:</span></div>
                ${formatSegment(seconds, 'Sec')}
            `;
        }

        // Indonesian Format
        if (countdownIdElement) {
             countdownIdElement.innerHTML = `
                ${formatSegment(days, 'Hari')}
                <div class="text-center"><span class="block">:</span></div>
                ${formatSegment(hours, 'Jam')}
                <div class="text-center"><span class="block">:</span></div>
                ${formatSegment(minutes, 'Menit')}
                <div class="text-center"><span class="block">:</span></div>
                ${formatSegment(seconds, 'Detik')}
            `;
        }
    };

    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);

    // === 6. Anchor Link Fix (Smooth Scroll to compensate for fixed header) ===
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Hanya berlaku untuk tautan navigasi internal (mengandung 'anchor')
            if (href.includes('-anchor')) {
                e.preventDefault();
                
                // Jika bahasa Indonesia aktif, kita perlu mengarahkan ke anchor ID
                let targetId = href.substring(1);
                if (!isEnglish && targetId.includes('-anchor') && !targetId.endsWith('-id')) {
                    targetId = targetId + '-id';
                }
                
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    
                    // Scroll to the element position minus the header height
                    window.scrollTo({
                        top: targetElement.offsetTop - headerHeight,
                        behavior: 'smooth'
                    });
                }
                
                // Pastikan menu mobile tertutup jika di klik
                mobileMenu.classList.remove('open');
            }
        });
    });

    // Initial calls
    updateLanguageContent(isEnglish);
    observeElements();
});