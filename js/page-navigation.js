/**
 * Page Navigation Module
 * Handles navigation between pages/sections in single-page layout
 */

const PageNavigation = (() => {
    /**
     * Scroll to a specific page/section
     */
    const scrollToPage = (pageId) => {
        const page = document.getElementById(pageId);
        if (page) {
            // Remove hidden class to make it visible
            page.classList.remove('hidden');
            
            // Scroll to the page
            page.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    /**
     * Navigate to page 3 from grid item click
     */
    const navigateToServicePage = (service) => {
        // Set service in data attribute for access in main.js
        const page3 = document.getElementById('page3');
        page3.setAttribute('data-service', service);
        
        // Update title
        const serviceTitle = document.getElementById('serviceTitle');
        if (serviceTitle) {
            serviceTitle.textContent = service.charAt(0).toUpperCase() + service.slice(1) + ' Details';
        }
        
        // Hide page 2, show page 3
        document.getElementById('page2').classList.add('hidden');
        scrollToPage('page3');
    };

    /**
     * Navigate back to page 2 from page 3
     */
    const backToServices = () => {
        document.getElementById('page3').classList.add('hidden');
        document.getElementById('page2').classList.remove('hidden');
        scrollToPage('page2');
    };

    /**
     * Navigate back to page 1
     */
    const backToPage1 = () => {
        document.getElementById('page2').classList.add('hidden');
        document.getElementById('page3').classList.add('hidden');
        scrollToPage('page1');
    };

    /**
     * Initialize grid item click handlers
     */
    const init = () => {
        const gridItems = document.querySelectorAll('.grid-item');
        gridItems.forEach(item => {
            item.addEventListener('click', () => {
                const service = item.getAttribute('data-service');
                navigateToServicePage(service);
            });
        });
    };

    return {
        init,
        scrollToPage,
        navigateToServicePage,
        backToServices,
        backToPage1
    };
})();
