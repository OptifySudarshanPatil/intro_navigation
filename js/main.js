/**
 * Main Application Script
 * Coordinates all modules and initialization
 */

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('Optify Industrial Solutions - Application Loaded');
    
    // Ensure page loads at the top
    window.scrollTo(0, 0);
    
    // Initialize orientation detection
    OrientationManager.init();
    
    // Initialize carousel on page 1
    if (document.querySelector('.solutions-carousel')) {
        CarouselManager.init();
    }
    
    // Show page 2 hint after 5 seconds on page 1
    const page2Hint = document.getElementById('page2Hint');
    setTimeout(() => {
        page2Hint.classList.remove('hidden');
    }, 5000);
    
    // Show page 3 hint when page 2 becomes visible
    const page3Hint = document.getElementById('page3Hint');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.target.id === 'page2' && entry.isIntersecting) {
                page2Hint.classList.add('hidden');
                // Initialize page navigation for grid items when page 2 becomes visible
                PageNavigation.init();
                
                // Hide page 1 to prevent scrolling back
                document.getElementById('page1').classList.add('hidden');
            }
            
            if (entry.target.id === 'page3' && entry.isIntersecting) {
                // Hide page 2 to prevent scrolling back
                document.getElementById('page2').classList.add('hidden');
                
                // Initialize image carousel when page 3 becomes visible
                if (document.querySelector('.carousel-track') && !window.carouselInitialized) {
                    ImageCarousel.init();
                    window.carouselInitialized = true;
                }
            }
        });
    }, { threshold: 0.7 });
    
    observer.observe(document.getElementById('page2'));
    observer.observe(document.getElementById('page3'));
    
    // Override image carousel auto-return to use page navigation
    const originalImageCarousel = window.ImageCarousel;
    if (originalImageCarousel) {
        const originalReturnToPage1 = originalImageCarousel.returnToPage1;
        originalImageCarousel.returnToPage1 = () => {
            window.carouselInitialized = false;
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
