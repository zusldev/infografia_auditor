// parallax effect on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const sections = document.querySelectorAll('.parallax-section');
    
    sections.forEach((section, index) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionOffset = scrolled - sectionTop;
        
        // only apply effect when section is in viewport
        if (sectionOffset > -sectionHeight && sectionOffset < sectionHeight) {
            const layers = section.querySelectorAll('.parallax-layer');
            
            layers.forEach((layer, layerIndex) => {
                // Different speeds for each layer
                const speed = (layerIndex + 1) * 0.3;
                const yPos = sectionOffset * speed;
                
                layer.style.transform = `translateY(${yPos}px)`;
            });
            
            // Fade effect on content
            const content = section.querySelector('.content');
            const opacity = 1 - Math.abs(sectionOffset) / sectionHeight;
            const scale = 0.8 + (opacity * 0.2);
            
            content.style.opacity = Math.max(0.3, opacity);
            content.style.transform = `scale(${scale})`;
        }
    });
});

// Initial animation
document.addEventListener('DOMContentLoaded', () => {
    const contents = document.querySelectorAll('.content');
    
    contents.forEach((content, index) => {
        content.style.opacity = '0';
        content.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            content.style.transition = 'opacity 0.5s, transform 0.5s';
            if (index === 0) {
                content.style.opacity = '1';
                content.style.transform = 'scale(1)';
            }
        }, 100);
    });
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
