/**
 * Page Navigation Module
 * Handles navigation between pages in the application
 */

const PageNavigation = (() => {
    /**
     * Navigate to a specific page
     */
    const navigateTo = (page, service = null) => {
        let url = '';
        
        if (page === 'page2') {
            url = 'page2.html';
        } else if (page === 'page3') {
            url = 'page3.html';
            if (service) {
                url += '?service=' + service;
            }
        } else if (page === 'page1') {
            url = 'index.html';
        }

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
                const service = item.getAttribute('data-service');
                navigateTo(page, service);
            });
        });
    };

    return {
        init,
        navigateTo
    };
})();

// Initialize on DOM ready if grid items exist
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.grid-item')) {
        PageNavigation.init();
    }
});
