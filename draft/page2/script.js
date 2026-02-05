/**
 * Main Application Script - Page 2
 * Coordinates all modules and initialization for services grid page
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log('Optify Industrial Solutions - Page 2 Loaded');
    
    // Initialize orientation detection
    OrientationManager.init();
    
    // Initialize page navigation
    PageNavigation.init();
    
    // Show scroll hint after 2 seconds
    const scrollHint = document.getElementById('scrollHint');
    setTimeout(() => {
        scrollHint.classList.remove('hidden');
    }, 2000);
    
    // Hide scroll hint when user starts scrolling
    window.addEventListener('scroll', () => {
        scrollHint.classList.add('hidden');
    });
    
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
