// script.js

document.addEventListener('DOMContentLoaded', () => {
    // === 1. Element Selection & State ===
    const enContent = document.getElementById('english-content');
    const idContent = document.getElementById('indonesian-content');
    const footerEn = document.getElementById('footer-en'); 
    const footerId = document.getElementById('footer-id'); 
    const fadeElements = document.querySelectorAll('.fade-item');

    // Language Toggles (Desktop & Mobile)
    const langToggleDesktop = document.getElementById('lang-toggle-desktop');
    const langToggleMobile = document.getElementById('lang-toggle-mobile'); // Dipertahankan untuk kontrol
    
    // Mobile Menu Elements
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    // Desktop Navigation Links
    const navLinksDesktop = document.querySelectorAll('header nav.hidden a');
    // Mobile Navigation Links
    const navLinksMobile = mobileMenu.querySelectorAll('a');
    
    // PERUBAHAN UTAMA: Default menjadi Bahasa Indonesia (false)
    let isEnglish = false; 
    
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
            // Update href untuk memastikan navigasi ke anchor yang benar
            if (isEng) {
                link.setAttribute('href', link.getAttribute('href').replace('-id', ''));
            } else {
                 if (!link.getAttribute('href').includes('-id')) {
                    link.setAttribute('href', link.getAttribute('href') + '-id');
                }
            }
        });

        // Update Mobile Links
        navLinksMobile.forEach((link, index) => {
            if (index < texts.length) {
                link.textContent = texts[index];
                 // Update href untuk mobile
                if (isEng) {
                    link.setAttribute('href', link.getAttribute('href').replace('-id', ''));
                } else {
                     if (!link.getAttribute('href').includes('-id')) {
                        link.setAttribute('href', link.getAttribute('href') + '-id');
                    }
                }
            }
        });
    };

    const updateLanguageContent = (isEng) => {
        if (isEng) {
            // Konten English aktif
            enContent.classList.remove('hidden');
            idContent.classList.add('hidden');
            if (footerEn) footerEn.classList.remove('hidden');
            if (footerId) footerId.classList.add('hidden');
        } else {
            // Konten Indonesia aktif
            enContent.classList.add('hidden');
            idContent.classList.remove('hidden');
            if (footerEn) footerEn.classList.add('hidden');
            if (footerId) footerId.classList.remove('hidden');
        }
        
        // Update teks tombol
        const btnText = isEng ? 'EN / ID' : 'ID / EN';
        if (langToggleDesktop) langToggleDesktop.textContent = btnText;
        if (langToggleMobile) langToggleMobile.textContent = btnText;
        
        // Panggil fungsi pembaruan teks navigasi dan href
        updateNavText(isEng);

        observeElements();
    };

    const toggleLanguage = () => {
        isEnglish = !isEnglish;
        updateLanguageContent(isEnglish);
        
        mobileMenu.classList.remove('open');
    };

    if (langToggleDesktop) langToggleDesktop.addEventListener('click', toggleLanguage);
    // Tombol mobile sekarang berada di luar menu, jadi listener-nya dipertahankan
    if (langToggleMobile) langToggleMobile.addEventListener('click', toggleLanguage); 

    // === 3. Mobile Hamburger Menu Functionality (Unchanged) ===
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
                
                // Logika ini disederhanakan karena href sudah disesuaikan oleh updateNavText
                const targetId = href.substring(1);
                
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    
                    window.scrollTo({
                        top: targetElement.offsetTop - headerHeight,
                        behavior: 'smooth'
                    });
                }
                
                mobileMenu.classList.remove('open');
            }
        });
    });

    // Initial calls: Bahasa Indonesia adalah default (isEnglish = false)
    updateLanguageContent(isEnglish); 
    observeElements();
});