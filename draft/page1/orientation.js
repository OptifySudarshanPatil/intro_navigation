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
        // Check on initial load
        handleOrientationChange();

        // Listen for orientation change events
        window.addEventListener('orientationchange', handleOrientationChange);
        window.addEventListener('resize', handleOrientationChange);
    };

    return {
        init,
        isPortrait
    };
})();

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    OrientationManager.init();
});
