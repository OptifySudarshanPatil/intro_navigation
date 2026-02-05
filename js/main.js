/**
 * Main Application Script
 * Coordinates all modules and initialization
 */

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('Optify Industrial Solutions - Application Loaded');
    
    // Initialize orientation detection
    OrientationManager.init();
    
    // Initialize carousel on page 1
    if (document.querySelector('.solutions-carousel')) {
        CarouselManager.init();
    }
    
    // Initialize page navigation for grid items
    PageNavigation.init();
    
    // Show page 2 hint after 5 seconds on page 1
    const page2Hint = document.getElementById('page2Hint');
    setTimeout(() => {
        page2Hint.classList.remove('hidden');
    }, 5000);
    
    // Hide page 2 hint when user scrolls or clicks on page 2
    const hidePage2Hint = () => {
        page2Hint.classList.add('hidden');
    };
    
    window.addEventListener('scroll', hidePage2Hint, { once: true });
    document.getElementById('page2').addEventListener('click', hidePage2Hint, { once: true });
    
    // Show page 3 hint when page 2 becomes visible
    const page3Hint = document.getElementById('page3Hint');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.target.id === 'page2' && entry.isIntersecting) {
                setTimeout(() => {
                    page3Hint.classList.remove('hidden');
                }, 1000); // Show hint after 1 second of viewing page 2
            }
            
            if (entry.target.id === 'page3' && entry.isIntersecting) {
                page3Hint.classList.add('hidden');
                // Initialize image carousel when page 3 becomes visible
                if (document.querySelector('.carousel-track')) {
                    ImageCarousel.init();
                }
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(document.getElementById('page2'));
    observer.observe(document.getElementById('page3'));
    
    // Exit button handler on page 3
    const exitBtn = document.getElementById('exitBtn');
    if (exitBtn) {
        exitBtn.addEventListener('click', () => {
            ImageCarousel.stop();
            PageNavigation.backToServices();
        });
    }
    
    // Override image carousel auto-return to use page navigation
    const originalImageCarousel = window.ImageCarousel;
    if (originalImageCarousel) {
        const originalReturnToPage1 = originalImageCarousel.returnToPage1;
        originalImageCarousel.returnToPage1 = () => {
            PageNavigation.backToPage1();
        };
    }
    
    // Fullscreen on click/tap (all pages)
    let hasRequestedFullscreen = false;
    
    const requestFullscreen = () => {
        if (hasRequestedFullscreen || document.fullscreenElement) {
            return;
        }
        
        hasRequestedFullscreen = true;
        const elem = document.documentElement;
        
        // Try different fullscreen methods for cross-browser/mobile support
        if (elem.requestFullscreen) {
            elem.requestFullscreen().catch(err => {
                console.log('Fullscreen request failed:', err);
                hasRequestedFullscreen = false;
            });
        } else if (elem.webkitRequestFullscreen) {
            elem.webkitRequestFullscreen();
        } else if (elem.webkitEnterFullscreen) {
            elem.webkitEnterFullscreen();
        } else if (elem.mozRequestFullScreen) {
            elem.mozRequestFullScreen();
        } else if (elem.msRequestFullscreen) {
            elem.msRequestFullscreen();
        } else {
            console.log('Fullscreen not supported on this device');
            hasRequestedFullscreen = false;
        }
    };
    
    // Listen for both click and touch events
    document.addEventListener('click', requestFullscreen, { once: false });
    document.addEventListener('touchstart', requestFullscreen, { once: false, passive: true });
    
    // Reset flag when exiting fullscreen
    document.addEventListener('fullscreenchange', () => {
        if (!document.fullscreenElement) {
            hasRequestedFullscreen = false;
        }
    });
    
    document.addEventListener('webkitfullscreenchange', () => {
        if (!document.webkitFullscreenElement) {
            hasRequestedFullscreen = false;
        }
    });
});
