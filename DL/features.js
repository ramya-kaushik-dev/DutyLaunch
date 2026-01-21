/* =========================================
   FEATURES PAGE SPECIFIC FUNCTIONALITY
   ========================================= */

// Smooth scroll animations for feature cards
document.addEventListener('DOMContentLoaded', () => {
    const featureItems = document.querySelectorAll('.feature-item');
    const statsBoxes = document.querySelectorAll('.stat-box');

    // Intersection Observer for lazy animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) rotateX(0deg)';
                }, index * 60);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Set initial styles for feature items
    featureItems.forEach((item) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px) rotateX(-10deg)';
        item.style.transition = 'opacity 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        observer.observe(item);
    });

    // Animate stat boxes
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'countUp 1s ease-out forwards';
            }
        });
    }, { threshold: 0.5 });

    statsBoxes.forEach((box) => {
        box.style.opacity = '0';
        statsObserver.observe(box);
    });

    // Add hover effect to feature items
    featureItems.forEach((item) => {
        item.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        item.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });

    // Scroll parallax effect for header
    const header = document.querySelector('.features-header');
    if (header) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            header.style.transform = `translateY(${scrollY * 0.5}px)`;
        });
    }
});

// Add animations to stylesheet
const style = document.createElement('style');
style.textContent = `
    @keyframes countUp {
        from {
            opacity: 0;
            transform: translateY(20px) scale(0.9);
        }
        to {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }

    @keyframes slideInDown {
        from {
            opacity: 0;
            transform: translateY(-30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes shimmer {
        0% {
            background-position: -1000px 0;
        }
        100% {
            background-position: 1000px 0;
        }
    }

    /* Smooth transitions for interactive elements */
    .feature-item li {
        transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }

    .stat-box {
        transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }
`;
document.head.appendChild(style);
