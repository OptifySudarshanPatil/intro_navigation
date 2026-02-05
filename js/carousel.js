/**
 * Carousel Module
 * Handles the vertical carousel rotation for solutions list
 */

const CarouselManager = (() => {
    const CAROUSEL_INTERVAL = 3000; // 3 seconds
    const ANIMATION_TIME = 600; // ms, matches CSS transition
    let currentIndex = 0;
    let carouselInterval;
    let isResetting = false;
    let isInitialLoad = true;

    /**
     * Get all carousel items
     */
    const getCarouselItems = () => {
        return document.querySelectorAll('.carousel-item');
    };

    /**
     * Show item at specific index with seamless loop
     */
    const showItem = (index, skipTransition = false) => {
        const items = getCarouselItems();
        const itemHeight = 1.4; // em units (matches CSS height)
        const carousel = document.querySelector('.solutions-carousel');
        const itemCount = items.length;

        if (skipTransition) {
            carousel.style.transition = 'none';
        }

        items.forEach((item, i) => {
            // Calculate offset with wrapping
            let offset = (i - index + itemCount) % itemCount;
            
            // Map to negative for items above: if offset > half, wrap to negative
            if (offset > itemCount / 2) {
                offset = offset - itemCount;
            }
            
            // Visibility logic based on initial load
            item.classList.remove('active');
            item.style.transform = `translateY(${offset * itemHeight}em)`;
            
            // Initial load: only show 0 and +1, no -1
            if (isInitialLoad) {
                if (offset >= 0 && offset <= 1) {
                    item.style.opacity = offset === 0 ? '1' : '0.5';
                    item.style.visibility = 'visible';
                    
                    if (offset === 0) {
                        item.classList.add('active');
                    }
                } else {
                    item.style.opacity = '0';
                    item.style.visibility = 'hidden';
                }
            } else {
                // Normal mode: show -1, 0, +1 with smooth fade
                if (offset >= -1 && offset <= 1) {
                    // Don't show -1 item immediately if it was just hidden (wrapping case)
                    if (offset === -1) {
                        // Delay visibility for wrapping items
                        const wasHidden = item.style.visibility === 'hidden';
                        if (wasHidden) {
                            item.style.visibility = 'hidden';
                            item.style.opacity = '0';
                            setTimeout(() => {
                                item.style.visibility = 'visible';
                                item.style.opacity = '0.5';
                            }, ANIMATION_TIME / 2);
                        } else {
                            item.style.opacity = '0.5';
                            item.style.visibility = 'visible';
                        }
                    } else {
                        item.style.opacity = offset === 0 ? '1' : '0.5';
                        item.style.visibility = 'visible';
                    }
                    
                    if (offset === 0) {
                        item.classList.add('active');
                    }
                } else {
                    // Fade out items that are out of range
                    item.style.opacity = '0';
                    item.style.visibility = 'hidden';
                }
            }
        });

        if (skipTransition) {
            // Force reflow and re-enable transition
            carousel.offsetHeight;
            setTimeout(() => {
                carousel.style.transition = 'transform 0.6s ease-in-out';
            }, 0);
        }
    };

    /**
     * Rotate to next carousel item with seamless loop
     */
    const nextItem = () => {
        if (isResetting) return;

        // After first rotation, enable normal -1 logic
        if (isInitialLoad) {
            isInitialLoad = false;
        }

        const items = getCarouselItems();
        currentIndex = (currentIndex + 1) % items.length;
        showItem(currentIndex);
    };

    /**
     * Start carousel rotation
     */
    const start = () => {
        if (carouselInterval) {
            clearInterval(carouselInterval);
        }
        carouselInterval = setInterval(nextItem, CAROUSEL_INTERVAL);
    };

    /**
     * Stop carousel rotation
     */
    const stop = () => {
        if (carouselInterval) {
            clearInterval(carouselInterval);
            carouselInterval = null;
        }
    };

    /**
     * Initialize carousel
     */
    const init = () => {
        showItem(0);
        start();
    };

    return {
        init,
        start,
        stop,
        nextItem
    };
})();

// Initialize on DOM ready if carousel exists
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.solutions-carousel')) {
        CarouselManager.init();
    }
});
