// =========================================
// Generative AI Website - Interactive Script
// =========================================

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. تفعيل حركات الظهور عند النزول (Scroll Reveal)
    const revealElements = document.querySelectorAll('.tool-card, .step-card, .info-card-large, .about-section, .pros-cons-container, .final-cta');
    
    const observerOptions = {
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        el.classList.add('reveal-init'); 
        observer.observe(el);
    });

    // 2. تحديث السنة تلقائياً
    const currentYear = new Date().getFullYear();
    console.log(`✨ Project Initialized - ${currentYear}`);

    // 3. زر العودة إلى الأعلى (Back to Top)
    // يجب أن يكون داخل الـ DOMContentLoaded لضمان وجود الزر في الصفحة
    const backToTopBtn = document.getElementById('backToTop');

    if (backToTopBtn) { // التأكد من وجود الزر لتجنب الأخطاء
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});