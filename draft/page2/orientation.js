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
            if (screen.orientation && screen.orientation.lock) {
                await screen.orientation.lock('landscape').catch(err => {
                    console.log('Orientation lock not available:', err.message);
                });
            }
        } catch (err) {
            console.log('Orientation lock error:', err.message);
        }
    };

    /**
     * Handle orientation change
     */
    const handleOrientationChange = () => {
        if (isPortrait()) {
            showAlert();
            requestLandscape();
        } else {
            hideAlert();
        }
    };

    /**
     * Initialize orientation detection
     */
    const init = () => {
        // Check initial orientation
        if (isPortrait()) {
            showAlert();
            requestLandscape();
        } else {
            hideAlert();
        }

        // Listen for orientation changes
        window.addEventListener('orientationchange', handleOrientationChange);
        window.addEventListener('resize', handleOrientationChange);
    };

    return {
        init,
        isPortrait,
        showAlert,
        hideAlert
    };
})();
