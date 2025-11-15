const translations = {
    en: {
        nav_home: "Home",
        nav_tables: "Tables",
        nav_products: "Products",
        nav_about: "About",
        nav_contact: "Contact",
        hero_title: "Elevate Your Game",
        hero_subtitle: "Premium pool tables for players who demand excellence",
        tables_title: "Our Tables",
        table1_header: "Brand of the table",
        table2_header: "2x Brand of the cheaper table",
        services_title: "Our Services",
        service1_header: "Professional re-tipping on site",
        service2_header: "Monthly tournaments with prize money",
        service3_header: "Mahjong private rooms",
        about_title: "About Solstice Billiards",
        about_text: "At Solstice Billiards, we're passionate about bringing the joys of chinese pool to Leeds. We are a local pool hall right in the middle of Leeds city center, and we have the best tables this side of China.",
        contact_title: "Get In Touch",
        form_name: "Your Name",
        form_email: "Your Email",
        form_message: "Your Message",
        form_submit: "Send Message",
        footer_text: "© 2025 Solstice Billiards. All rights reserved."
    },
    zh: {
        nav_home: "首页",
        nav_tables: "球桌",
        nav_products: "产品",
        nav_about: "关于我们",
        nav_contact: "联系我们",
        hero_title: "提升您的球技",
        hero_subtitle: "为追求卓越的球手提供优质台球桌",
        tables_title: "我们的球桌",
        table1_header: "球桌品牌",
        table2_header: "经济型球桌品牌",
        services_title: "我们的服务",
        service1_header: "专业现场更换皮头服务",
        service2_header: "每月奖金锦标赛",
        service3_header: "麻将包间",
        about_title: "关于至尊台球俱乐部",
        about_text: "在至尊台球俱乐部，我们热衷于将中式台球的乐趣带到利兹。我们是位于利兹市中心的本地台球馆，拥有中国以外最好的球桌。",
        contact_title: "联系我们",
        form_name: "您的姓名",
        form_email: "您的邮箱",
        form_message: "您的留言",
        form_submit: "发送消息",
        footer_text: "© 2025 至尊台球俱乐部。版权所有。"
    }
};

let currentLang = localStorage.getItem('language') || 'en';

// Function to change language
function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    
    // Update all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update placeholders
    document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
        const key = element.getAttribute('data-translate-placeholder');
        if (translations[lang] && translations[lang][key]) {
            element.placeholder = translations[lang][key];
        }
    });
    
    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
}

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    // Initialize language
    changeLanguage(currentLang);
    
    // Language switcher
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            changeLanguage(lang);
        });
    });
    
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                navMenu.classList.remove('active');
            }
        });
    });
    
    // Form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We\'ll get back to you soon.');
            contactForm.reset();
        });
    }
    
    // Scroll animation for elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.product-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s, transform 0.6s';
        observer.observe(card);
    });
});