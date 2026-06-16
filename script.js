// HTTPからHTTPSへの自動リダイレクト（ローカル開発環境を除く）
if (window.location.protocol === 'http:' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
    window.location.href = window.location.href.replace('http:', 'https:');
}

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Header Scroll Effect
    // ==========================================
    const header = document.getElementById('header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // ==========================================
    // 2. Mobile Menu Toggle
    // ==========================================
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const toggleMenu = () => {
        menuToggle.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    };
    
    menuToggle.addEventListener('click', toggleMenu);
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // ==========================================
    // 3. Smooth Scroll offset correction
    // ==========================================
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    
    scrollLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;
            
            e.preventDefault();
            
            const headerHeight = header.offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = targetPosition - headerHeight;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        });
    });

    // ==========================================
    // 4. Gallery Category Filtering
    // ==========================================
    const tabButtons = document.querySelectorAll('.gallery-tab-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // アクティブクラスの切り替え
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterValue === 'all') {
                    item.classList.remove('hide');
                    // ALLの時はフェードインアニメーションを再度適用できるようにreveal activeを保持
                    item.classList.add('active');
                } else if (itemCategory === filterValue) {
                    item.classList.remove('hide');
                    item.classList.add('active');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    // ==========================================
    // 5. Reveal on Scroll (Intersection Observer)
    // ==========================================
    const revealElements = [
        document.querySelector('.concept-text'),
        document.querySelector('.section-title-wrap'),
        document.querySelector('.profile-image-wrap'),
        document.querySelector('.profile-content'),
        document.querySelector('.menu-list-wrap'),
        document.querySelector('.access-info'),
        document.querySelector('.access-map-wrap'),
        document.querySelector('.blog .blog-content'),
        document.querySelector('.blog .blog-image-wrap'),
        document.querySelector('.recruit .section-title-wrap'),
        document.querySelector('.recruit .recruit-content')
    ];
    
    galleryItems.forEach(item => revealElements.push(item));
    
    revealElements.forEach(el => {
        if (el) {
            if (!el.classList.contains('reveal-left')) {
                el.classList.add('reveal');
            }
        }
    });
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => {
        if (el) revealObserver.observe(el);
    });
});
