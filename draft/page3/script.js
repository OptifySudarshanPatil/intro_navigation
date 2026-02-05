/**
 * Main Application Script - Page 3
 * Coordinates image carousel and page navigation
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log('Optify Industrial Solutions - Page 3 Loaded');
    
    // Get service from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const service = urlParams.get('service') || 'Services';
    const serviceTitle = document.getElementById('serviceTitle');
    
    if (serviceTitle) {
        serviceTitle.textContent = service.charAt(0).toUpperCase() + service.slice(1) + ' Details';
    }
    
    // Initialize orientation detection
    OrientationManager.init();
    
    // Initialize image carousel
    ImageCarousel.init();
    
    // Exit button handler
    const exitBtn = document.getElementById('exitBtn');
    if (exitBtn) {
        exitBtn.addEventListener('click', () => {
            ImageCarousel.stop();
            ImageCarousel.returnToPage1();
        });
    }
    
    // Fullscreen on click/tap
    let hasRequestedFullscreen = false;
    
    const requestFullscreen = () => {
        if (hasRequestedFullscreen || document.fullscreenElement) {
            return;
        }
        
        hasRequestedFullscreen = true;
        const elem = document.documentElement;
        
        if (elem.requestFullscreen) {
            elem.requestFullscreen().catch(err => {
                console.log('Fullscreen request failed:', err);
                hasRequestedFullscreen = false;
            });
        } else if (elem.webkitRequestFullscreen) {
            elem.webkitRequestFullscreen();
        } else if (elem.mozRequestFullScreen) {
            elem.mozRequestFullScreen();
        } else if (elem.msRequestFullscreen) {
            elem.msRequestFullscreen();
        } else {
            console.log('Fullscreen not supported');
            hasRequestedFullscreen = false;
        }
    };
    
    document.addEventListener('click', requestFullscreen);
    document.addEventListener('touchstart', requestFullscreen, { passive: true });
    
    document.addEventListener('fullscreenchange', () => {
        if (!document.fullscreenElement) {
            hasRequestedFullscreen = false;
        }
    });
});
