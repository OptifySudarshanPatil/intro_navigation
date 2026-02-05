/**
 * Page Navigation Module
 * Handles navigation between pages in the application
 */

const PageNavigation = (() => {
    /**
     * Navigate to a specific page
     */
    const navigateTo = (page) => {
        // In a single-page app, this would change views
        // For now, we'll navigate to the actual page
        // Adjust paths based on actual folder structure
        const pageMap = {
            'page3-sales': '../page3/index.html?service=sales',
            'page3-support': '../page3/index.html?service=support',
            'page3-consulting': '../page3/index.html?service=consulting'
        };

        const url = pageMap[page];
        if (url) {
            window.location.href = url;
        }
    };

    /**
     * Initialize grid item click handlers
     */
    const init = () => {
        const gridItems = document.querySelectorAll('.grid-item');
        gridItems.forEach(item => {
            item.addEventListener('click', () => {
                const page = item.getAttribute('data-page');
                navigateTo(page);
            });
        });
    };

    return {
        init,
        navigateTo
    };
})();
