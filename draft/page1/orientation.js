/**
 * Orientation Detection Module
 * Handles device orientation changes and prompts user to rotate to landscape
 */

const OrientationManager = (() => {
    const alertElement = document.getElementById('orientationAlert');
    const LANDSCAPE = 'landscape';
    const PORTRAIT = 'portrait';

    /**
     * Check if device is in portrait orientation
     */
    const isPortrait = () => {
        return window.innerHeight > window.innerWidth;
    };

    /**
     * Show orientation alert
     */
    const showAlert = () => {
        if (alertElement) {
            alertElement.classList.remove('hidden');
        }
    };

    /**
     * Hide orientation alert
     */
    const hideAlert = () => {
        if (alertElement) {
            alertElement.classList.add('hidden');
        }
    };

    /**
     * Request landscape orientation lock
     */
    const requestLandscape = async () => {
        try {
            // Check if Screen Orientation API is supported
            if (screen.orientation && screen.orientation.lock) {
                await screen.orientation.lock('landscape').catch(err => {
                    console.log('Orientation lock not available:', err.message);
                });
            } else if (window.screen.lockOrientation) {
                // Older API for some browsers
                window.screen.lockOrientation('landscape');
            } else if (window.screen.mozLockOrientation) {
                // Firefox
                window.screen.mozLockOrientation('landscape');
            } else if (window.screen.msLockOrientation) {
                // IE/Edge
                window.screen.msLockOrientation('landscape');
            } else {
                console.log('Screen orientation lock not supported');
            }
        } catch (err) {
            console.log('Could not lock orientation:', err.message);
        }
    };

    /**
     * Handle orientation change
     */
    const handleOrientationChange = () => {
        if (isPortrait()) {
            showAlert();
        } else {
            hideAlert();
        }
    };

    /**
     * Initialize orientation detection
     */
    const init = () => {
        // Try to lock to landscape on page load if in portrait
        if (isPortrait()) {
            requestLandscape();
        }
        
        // Check on initial load
        handleOrientationChange();

        // Listen for orientation change events
        window.addEventListener('orientationchange', handleOrientationChange);
        window.addEventListener('resize', handleOrientationChange);
    };

    return {
        init,
        isPortrait,
        requestLandscape
    };
})();

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    OrientationManager.init();
});
