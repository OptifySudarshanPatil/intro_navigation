/**
 * Image Carousel Module
 * Handles manual scroll-based carousel rotation through 4 images per slot, 4 slots total
 */

const ImageCarousel = (() => {
    const IMAGES_PER_SLOT = 4;
    const TOTAL_SLOTS = 4;
    const AUTO_RETURN_DELAY = 500; // 500ms after completion
    const SCROLL_THROTTLE = 800; // Minimum time between scroll advances (ms)
    const SWIPE_THRESHOLD = 50; // Minimum swipe distance in pixels
    
    let currentSlot = 0;
    let currentImageInSlot = 0;
    let autoReturnTimeout;
    let isCompleted = false;
    let lastScrollTime = 0;
    let isScrolling = false;
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;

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
     * Move to previous image
     */
    const previousImage = () => {
        if (currentSlot === 0 && currentImageInSlot === 0) {
            // Already at the beginning
            return;
        }

        currentImageInSlot--;

        if (currentImageInSlot < 0) {
            // Move to previous slot
            currentSlot--;
            currentImageInSlot = IMAGES_PER_SLOT - 1;

            // Show previous slot and hide others (only for landscape)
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
     * Handle touch start
     */
    const handleTouchStart = (event) => {
        if (isCompleted) return;
        
        touchStartX = event.changedTouches[0].screenX;
        touchStartY = event.changedTouches[0].screenY;
    };

    /**
     * Handle touch end and detect swipe
     */
    const handleTouchEnd = (event) => {
        if (isCompleted || isScrolling) return;

        touchEndX = event.changedTouches[0].screenX;
        touchEndY = event.changedTouches[0].screenY;

        handleSwipe();
    };

    /**
     * Detect swipe direction and navigate
     */
    const handleSwipe = () => {
        const currentTime = Date.now();
        if (currentTime - lastScrollTime < SCROLL_THROTTLE) {
            return;
        }

        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        
        // Check if horizontal swipe is more significant than vertical
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > SWIPE_THRESHOLD) {
            isScrolling = true;
            lastScrollTime = currentTime;

            if (deltaX < 0) {
                // Swipe left - go to next image
                nextImage();
            } else {
                // Swipe right - go to previous image
                previousImage();
            }

            setTimeout(() => {
                isScrolling = false;
            }, SCROLL_THROTTLE);
        }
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

        // Add scroll and touch event listeners for manual control
        const page3 = document.getElementById('page3');
        if (page3) {
            // Mouse/trackpad scroll
            page3.addEventListener('wheel', handleScroll, { passive: false });
            
            // Touch swipe
            page3.addEventListener('touchstart', handleTouchStart, { passive: true });
            page3.addEventListener('touchend', handleTouchEnd, { passive: true });
        }
    };

    /**
     * Stop carousel
     */
    const stop = () => {
        clearTimeout(autoReturnTimeout);
        
        // Remove event listeners
        const page3 = document.getElementById('page3');
        if (page3) {
            page3.removeEventListener('wheel', handleScroll);
            page3.removeEventListener('touchstart', handleTouchStart);
            page3.removeEventListener('touchend', handleTouchEnd);
        }
    };

    return {
        init,
        stop,
        nextImage,
        previousImage,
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
