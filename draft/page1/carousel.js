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
            
            // Only show items within visible range: -1, 0, +1
            item.classList.remove('active');
            item.style.transform = `translateY(${offset * itemHeight}em)`;
            
            if (offset >= -1 && offset <= 1) {
                item.style.visibility = 'visible';
                
                // Mark current as active (more opaque)
                if (offset === 0) {
                    item.classList.add('active');
                }
            } else {
                // Hide items that are wrapping around
                item.style.visibility = 'hidden';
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

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    CarouselManager.init();
});
