/* js/featured-carousels.js - Carruseles interactivos para Experiencias Destacadas */
document.addEventListener('DOMContentLoaded', () => {
    const carousels = document.querySelectorAll('.service-img-wrapper.is-carousel');
    if (carousels.length === 0) return;

    const syncVideosInContainer = (container, activeIndex) => {
        const slides = container.querySelectorAll('.featured-slide');
        slides.forEach((slide, idx) => {
            const video = slide.querySelector('video');
            if (!video) return;
            if (idx === activeIndex) {
                if (!video.getAttribute('src') && video.dataset.src) {
                    video.setAttribute('src', video.dataset.src);
                }
                video.play().catch(() => {});
            } else {
                video.pause();
                try {
                    video.currentTime = 0;
                } catch (_) {}
            }
        });
    };

    const setActiveSlide = (container, nextIndex) => {
        const slides = container.querySelectorAll('.featured-slide');
        const counter = container.querySelector('.carousel-counter-pill');
        if (slides.length === 0) return;

        const total = slides.length;
        const normalized = ((nextIndex % total) + total) % total;

        slides.forEach((slide, idx) => {
            slide.classList.toggle('active', idx === normalized);
        });
        container.dataset.activeIndex = String(normalized);

        if (counter) {
            counter.textContent = `${normalized + 1} / ${total}`;
        }
        syncVideosInContainer(container, normalized);
    };

    carousels.forEach(container => {
        container.dataset.activeIndex = '0';

        const prevBtn = container.querySelector('.carousel-nav-btn.prev');
        const nextBtn = container.querySelector('.carousel-nav-btn.next');
        const getCurrentIndex = () => parseInt(container.dataset.activeIndex || '0', 10);

        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                setActiveSlide(container, getCurrentIndex() - 1);
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                setActiveSlide(container, getCurrentIndex() + 1);
            });
        }

        // Soporte táctil (swipe) en móvil
        let touchStartX = 0;
        container.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches.length === 1) {
                touchStartX = e.touches[0].clientX;
            }
        }, { passive: true });

        container.addEventListener('touchend', (e) => {
            if (!e.changedTouches || e.changedTouches.length !== 1) return;
            const deltaX = e.changedTouches[0].clientX - touchStartX;
            if (Math.abs(deltaX) > 40) {
                setActiveSlide(container, getCurrentIndex() + (deltaX < 0 ? 1 : -1));
            }
        }, { passive: true });

        // Pausar/reproducir vídeo al tocar sobre él
        container.querySelectorAll('video').forEach(video => {
            video.addEventListener('click', () => {
                if (video.paused) {
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            });
        });
    });
});
