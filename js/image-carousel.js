/**
 * Image Carousel Module
 * Handles manual scroll-based carousel rotation through 4 images per slot, 4 slots total
 */

const ImageCarousel = (() => {
    const IMAGES_PER_SLOT = 4;
    const TOTAL_SLOTS = 4;
    const AUTO_RETURN_DELAY = 500; // 500ms after completion
    const SCROLL_THROTTLE = 800; // Minimum time between scroll advances (ms)
    
    let currentSlot = 0;
    let currentImageInSlot = 0;
    let autoReturnTimeout;
    let isCompleted = false;
    let lastScrollTime = 0;
    let isScrolling = false;

    /**
     * Get all carousel tracks
     */
    const getTracks = () => {
        return document.querySelectorAll('.carousel-track');
    };

    /**
     * Update carousel position for a specific track
     */
    const updateCarouselPosition = (track) => {
        const imageIndex = currentImageInSlot;
        const translateValue = -imageIndex * 100;
        track.style.transform = `translateX(${translateValue}%)`;
    };

    /**
     * Update progress bar
     */
    const updateProgressBar = () => {
        const progressBar = document.getElementById('progressBar');
        if (!progressBar) return;
        
        const totalImages = TOTAL_SLOTS * IMAGES_PER_SLOT;
        const currentImageNumber = currentSlot * IMAGES_PER_SLOT + currentImageInSlot;
        const percentage = (currentImageNumber / totalImages) * 100;
        progressBar.style.width = percentage + '%';
    };

    /**
     * Check if in landscape view
     */
    const isLandscapeMobile = () => {
        return window.matchMedia('(orientation: landscape)').matches;
    };

    /**
     * Move to next image in current slot
     */
    const nextImage = () => {
        currentImageInSlot++;

        if (currentImageInSlot >= IMAGES_PER_SLOT) {
            // Move to next slot
            currentImageInSlot = 0;
            currentSlot++;

            if (currentSlot >= TOTAL_SLOTS) {
                // All slots completed
                isCompleted = true;
                handleCompletion();
                return;
            }

            // Show next slot and hide previous ones (only for mobile landscape)
            if (isLandscapeMobile()) {
                const slots = document.querySelectorAll('.carousel-slot');
                slots.forEach((slot, index) => {
                    if (index === currentSlot) {
                        slot.classList.add('active');
                    } else {
                        slot.classList.remove('active');
                    }
                });
            }
        }

        updateCarouselPosition(getTracks()[currentSlot]);
        updateProgressBar();
    };

    /**
     * Handle carousel completion
     */
    const handleCompletion = () => {
        // Auto return to page 1 after delay
        autoReturnTimeout = setTimeout(() => {
            returnToPage1();
        }, AUTO_RETURN_DELAY);
    };

    /**
     * Return to page 1
     */
    const returnToPage1 = () => {
        // This will be overridden in main.js to use PageNavigation
        // Default behavior for reference
        console.log('Returning to page 1');
    };

    /**
     * Handle scroll event
     */
    const handleScroll = (event) => {
        if (isCompleted || isScrolling) return;

        const currentTime = Date.now();
        if (currentTime - lastScrollTime < SCROLL_THROTTLE) {
            return;
        }

        // Detect scroll direction
        const delta = event.deltaY || event.detail || event.wheelDelta;
        
        if (delta > 0) {
            // Scrolling down - advance to next image
            event.preventDefault();
            isScrolling = true;
            lastScrollTime = currentTime;
            
            nextImage();
            
            setTimeout(() => {
                isScrolling = false;
            }, SCROLL_THROTTLE);
        }
    };

    /**
     * Initialize carousel
     */
    const init = () => {
        // Reset position for all tracks and set up slot visibility
        const tracks = getTracks();
        const slots = document.querySelectorAll('.carousel-slot');
        
        tracks.forEach((track, index) => {
            track.style.transform = 'translateX(0)';
        });

        // Show only first slot, hide others (only for landscape)
        if (isLandscapeMobile()) {
            slots.forEach((slot, index) => {
                if (index === 0) {
                    slot.classList.add('active');
                } else {
                    slot.classList.remove('active');
                }
            });
        }

        currentSlot = 0;
        currentImageInSlot = 0;
        isCompleted = false;
        lastScrollTime = 0;

        updateProgressBar();

        // Add scroll event listener for manual control
        const page3 = document.getElementById('page3');
        if (page3) {
            page3.addEventListener('wheel', handleScroll, { passive: false });
            page3.addEventListener('touchmove', handleScroll, { passive: false });
        }
    };

    /**
     * Stop carousel
     */
    const stop = () => {
        clearTimeout(autoReturnTimeout);
        
        // Remove scroll event listeners
        const page3 = document.getElementById('page3');
        if (page3) {
            page3.removeEventListener('wheel', handleScroll);
            page3.removeEventListener('touchmove', handleScroll);
        }
    };

    return {
        init,
        stop,
        nextImage,
        returnToPage1,
        isCompleted: () => isCompleted
    };
})();

// Initialize on DOM ready if image carousel exists
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.carousel-track')) {
        ImageCarousel.init();
    }
});
