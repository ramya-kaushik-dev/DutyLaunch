document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    const inputs = document.querySelectorAll('input, textarea');

    // Add float animation to inputs on focus (handled by CSS mostly, but JS for cleanup)
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', () => {
            if (input.value === '') {
                input.parentElement.classList.remove('focused');
            }
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = form.querySelector('.submit-btn');
        const originalBtnText = btn.innerHTML;

        // Loading State
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
        btn.style.opacity = '0.7';
        btn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Reset Button
            btn.innerHTML = originalBtnText;
            btn.style.opacity = '1';
            btn.disabled = false;

            // Show Success
            successMessage.style.display = 'block';
            form.reset();

            // Hide Success after 5 seconds
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);

        }, 1500);
    });

    // Subtle parallax for blobs
    document.addEventListener('mousemove', (e) => {
        const blobs = document.querySelectorAll('.blob');
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        blobs.forEach((blob, index) => {
            const speed = (index + 1) * 20;
            const xOffset = (window.innerWidth / 2 - e.clientX) / speed;
            const yOffset = (window.innerHeight / 2 - e.clientY) / speed;

            blob.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });
    });
});