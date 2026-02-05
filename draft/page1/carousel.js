/**
 * Carousel Module
 * Handles the vertical carousel rotation for solutions list
 */

const CarouselManager = (() => {
    const CAROUSEL_INTERVAL = 3000; // 3 seconds
    let currentIndex = 0;
    let carouselInterval;

    /**
     * Get all carousel items
     */
    const getCarouselItems = () => {
        return document.querySelectorAll('.carousel-item');
    };

    /**
     * Show item at specific index with odometer rolling effect
     */
    const showItem = (index) => {
        const items = getCarouselItems();
        const itemHeight = 1.4; // em units (matches CSS height)

        items.forEach((item, i) => {
            // Calculate vertical position for odometer effect
            const position = (i - index) * itemHeight;
            // Roll in from top, display current, roll out to bottom
            item.style.transform = `translateY(calc(${position}em))`;
        });
    };

    /**
     * Rotate to next carousel item
     */
    const nextItem = () => {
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
