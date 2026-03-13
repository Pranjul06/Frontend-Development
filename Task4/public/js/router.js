// Import UI views
import Home from './views/Home.js';
import Register from './views/Register.js';

/**
 * SPA Router Logic
 * Utilizes the HTML5 History API to intercept navigation events and 
 * update the DOM without causing a full page refresh.
 */

// Route mapping array
const routes = [
    { path: '/', view: Home },
    { path: '/register', view: Register }
];

const navigateTo = url => {
    // Push the new state to browser history
    history.pushState(null, null, url);
    router();
};

const router = async () => {
    // 1. Identify current path match
    const potentialMatches = routes.map(route => {
        return {
            route: route,
            isMatch: location.pathname === route.path
        };
    });

    let match = potentialMatches.find(potentialMatch => potentialMatch.isMatch);

    // Default to home page if route doesn't exist (404 handling logic)
    if (!match) {
        match = {
            route: routes[0],
            isMatch: true
        };
    }

    // 2. Instantiate the matched view
    const view = new match.route.view();

    // 3. Inject the view's HTML straight into the `#app` DOM container dynamically
    document.querySelector('#app').innerHTML = await view.getHtml();
    
    // 4. Execute any DOM manipulation logic tied to this specific view
    if (typeof view.executeDOMManipulation === 'function') {
        view.executeDOMManipulation();
    }
    
    // 5. Update active link styling
    updateActiveLinks();
};

const updateActiveLinks = () => {
    document.querySelectorAll('.nav-links a').forEach(link => {
        if(link.getAttribute('href') === location.pathname) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
};

// Listen to browser "Back" and "Forward" events
window.addEventListener('popstate', router);

// Execute on DOM Load
document.addEventListener('DOMContentLoaded', () => {
    // Catch-all click listener to override standard <a> link behavior 
    // and route via Javascript instead for internal links
    document.body.addEventListener('click', e => {
        if (e.target.matches('[data-link]')) {
            e.preventDefault();
            navigateTo(e.target.href);
        }
    });

    // Run router logic for initial page load
    router();
});
