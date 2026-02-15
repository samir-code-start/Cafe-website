// Animations using Intersection Observer

document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Select elements to animate
    const animateElements = document.querySelectorAll('.animate');
    animateElements.forEach(el => {
        observer.observe(el);
    });
});

/* 
 * Note: CSS for these classes is required in responsive.css or main.css.
 * I'll add the necessary CSS to main.css if not present, but for now 
 * let's ensure the JS adds the class.
 * 
 * Required CSS (Concept):
 * .animate { opacity: 0; transform: translateY(30px); transition: all 0.6s ease; }
 * .animate.fade-in { opacity: 1; transform: translateY(0); }
 */
