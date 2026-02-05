/**
 * Main Application Script
 * Coordinates all modules and initialization
 */

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('Optify Industrial Solutions - Page 1 Loaded');
    
    // Fullscreen on click/tap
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
        } else if (elem.webkitRequestFullscreen) { // Safari desktop
            elem.webkitRequestFullscreen();
        } else if (elem.webkitEnterFullscreen) { // iOS Safari
            elem.webkitEnterFullscreen();
        } else if (elem.mozRequestFullScreen) { // Firefox
            elem.mozRequestFullScreen();
        } else if (elem.msRequestFullscreen) { // IE11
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


