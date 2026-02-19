document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            } else {
                reveal.classList.remove('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    // Trigger once on load
    revealOnScroll();

    // Smooth Scrolling for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Next Section Button Logic
    document.querySelectorAll('.next-section-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const currentSection = e.target.closest('section');
            const nextSection = currentSection.nextElementSibling;

            if (nextSection && nextSection.tagName === 'SECTION') {
                nextSection.scrollIntoView({ behavior: 'smooth' });
            } else if (nextSection && nextSection.tagName === 'FOOTER') {
                nextSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 3D Tilt Effect for non-flipping cards
    const cards = document.querySelectorAll('.trait-card, .big-card, .hobby-item');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg
            const rotateY = ((x - centerX) / centerX) * 10; // Max 10deg

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });

    // Constellation Effect (Twinkling Night Sky)
    const canvas = document.getElementById('constellation');
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];

    const initCanvas = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        createParticles();
    };

    const createParticles = () => {
        particles = [];
        const quantity = (width * height) / 10000; // Adjusted density
        for (let i = 0; i < quantity; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 2, // Tiny circular points
                alpha: Math.random(),
                targetAlpha: Math.random(), // Target opacity for smooth transition
                speed: Math.random() * 0.01 + 0.002 // Slow twinkling speed
            });
        }
    };

    const draw = () => {
        ctx.clearRect(0, 0, width, height);

        particles.forEach(p => {
            // Smooth Twinkling: Move alpha towards targetAlpha
            if (p.alpha < p.targetAlpha) {
                p.alpha += p.speed;
                if (p.alpha > p.targetAlpha) p.alpha = p.targetAlpha;
            } else {
                p.alpha -= p.speed;
                if (p.alpha < p.targetAlpha) p.alpha = p.targetAlpha;
            }

            // Pick a new target alpha when reached
            if (Math.abs(p.alpha - p.targetAlpha) < 0.01) {
                p.targetAlpha = Math.random();
            }

            // Draw Static Point
            ctx.beginPath();
            ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
        });

        requestAnimationFrame(draw);
    };

    window.addEventListener('resize', initCanvas);
    initCanvas();
    draw();
});
