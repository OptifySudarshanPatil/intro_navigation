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
            // Use modulo to create seamless wrapping
            const offset = (i - index + itemCount) % itemCount;
            const position = offset < itemCount / 2 ? offset : offset - itemCount;
            item.style.transform = `translateY(calc(${position * itemHeight}em))`;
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
