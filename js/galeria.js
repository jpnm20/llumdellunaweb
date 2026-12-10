/* js/galeria.js */
document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const categorySections = Array.from(document.querySelectorAll('.gallery-category-section'));

    const getVisibleCount = () => {
        if (window.innerWidth <= 600) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 4;
    };

    const initCarousel = (carouselEl) => {
        const track = carouselEl.querySelector('.gallery-carousel-track');
        const prevBtn = carouselEl.querySelector('.gallery-carousel-prev');
        const nextBtn = carouselEl.querySelector('.gallery-carousel-next');
        if (!track) return null;

        const originalSlides = Array.from(track.querySelectorAll('.gallery-slide'));
        let cloneCount = 0;
        let trackIndex = 0;
        let isTransitioning = false;

        const getStepWidth = () => {
            const firstSlide = track.querySelector('.gallery-slide');
            if (!firstSlide) return 0;
            const style = window.getComputedStyle(track);
            const gap = parseFloat(style.columnGap || style.gap) || 20;
            return firstSlide.getBoundingClientRect().width + gap;
        };

        const setTrackTransform = (instant = false) => {
            if (instant) {
                track.classList.add('is-instant');
            } else {
                track.classList.remove('is-instant');
            }
            const step = getStepWidth();
            track.style.transform = `translate3d(${-(trackIndex * step)}px, 0, 0)`;
            if (instant) {
                void track.offsetWidth;
                track.classList.remove('is-instant');
            }
        };

        const bindSlideClick = (slideEl) => {
            slideEl.addEventListener('click', () => {
                slideEl.classList.toggle('is-flipped');
            });
        };

        const build = () => {
            const visibleCount = getVisibleCount();
            const total = originalSlides.length;
            const canLoop = total > visibleCount;

            cloneCount = canLoop ? visibleCount : 0;
            trackIndex = cloneCount;
            isTransitioning = false;

            track.innerHTML = '';

            if (canLoop) {
                for (let i = total - cloneCount; i < total; i++) {
                    const clone = originalSlides[i].cloneNode(true);
                    clone.setAttribute('aria-hidden', 'true');
                    bindSlideClick(clone);
                    track.appendChild(clone);
                }
            }

            originalSlides.forEach((slide) => {
                const node = slide.cloneNode(true);
                bindSlideClick(node);
                track.appendChild(node);
            });

            if (canLoop) {
                for (let i = 0; i < cloneCount; i++) {
                    const clone = originalSlides[i].cloneNode(true);
                    clone.setAttribute('aria-hidden', 'true');
                    bindSlideClick(clone);
                    track.appendChild(clone);
                }
            }

            if (prevBtn) prevBtn.classList.toggle('is-hidden', !canLoop);
            if (nextBtn) nextBtn.classList.toggle('is-hidden', !canLoop);

            setTrackTransform(true);
        };

        const move = (delta) => {
            if (isTransitioning || cloneCount === 0) return;
            isTransitioning = true;
            trackIndex += delta;
            setTrackTransform(false);
        };

        track.addEventListener('transitionend', (e) => {
            if (e.target !== track) return;
            if (cloneCount === 0) {
                isTransitioning = false;
                return;
            }
            const total = originalSlides.length;
            if (trackIndex >= cloneCount + total) {
                trackIndex -= total;
                setTrackTransform(true);
            } else if (trackIndex < cloneCount) {
                trackIndex += total;
                setTrackTransform(true);
            }
            isTransitioning = false;
        });

        if (prevBtn) prevBtn.addEventListener('click', () => move(-1));
        if (nextBtn) nextBtn.addEventListener('click', () => move(1));

        // Soporte táctil (swipe)
        let touchStartX = 0;
        track.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        track.addEventListener('touchend', (e) => {
            const diff = e.changedTouches[0].screenX - touchStartX;
            if (Math.abs(diff) > 45) {
                move(diff < 0 ? 1 : -1);
            }
        }, { passive: true });

        const refreshTranslations = () => {
            if (window.i18n && typeof window.i18n.get === 'function') {
                originalSlides.forEach(slide => {
                    slide.querySelectorAll('[data-i18n]').forEach(el => {
                        const t = window.i18n.get(el.getAttribute('data-i18n'));
                        if (t) el.textContent = t;
                    });
                });
                build();
            }
        };

        build();

        return { build, setTrackTransform, refreshTranslations };
    };

    const carousels = categorySections
        .map(section => ({
            section,
            api: initCarousel(section.querySelector('.gallery-carousel'))
        }))
        .filter(item => item.api !== null);

    // Filtros por categoría
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            carousels.forEach(({ section, api }) => {
                const sectionCat = section.getAttribute('data-section');
                const visible = filterValue === 'all' || sectionCat === filterValue;
                section.style.display = visible ? '' : 'none';
                if (visible) {
                    api.build();
                }
            });
        });
    });

    // Recalcular en resize
    let lastVisible = getVisibleCount();
    window.addEventListener('resize', () => {
        const nowVisible = getVisibleCount();
        const countChanged = nowVisible !== lastVisible;
        if (countChanged) lastVisible = nowVisible;

        carousels.forEach(({ section, api }) => {
            if (section.style.display === 'none') return;
            if (countChanged) {
                api.build();
            } else {
                api.setTrackTransform(true);
            }
        });
    });

    // Actualizar textos si cambia el idioma
    window.addEventListener('languageChanged', () => {
        carousels.forEach(({ api }) => api.refreshTranslations());
    });
});
