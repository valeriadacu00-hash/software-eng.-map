// Document DOM Elements
const arrowBtn = document.getElementById('transition-trigger');
const welcomeScreen = document.getElementById('welcome-screen');
const mapHub = document.getElementById('map-hub');
const summaryToggles = document.querySelectorAll('.info-arrow-toggle');

// 1. THE SKIP CHECK: If returning from a content page, skip the animation
if (window.location.hash === '#map-hub') {
    if (welcomeScreen && mapHub) {
        welcomeScreen.style.display = 'none'; // Instantly hides the Hello screen
        mapHub.style.display = 'block';       // Instantly shows the grid
        mapHub.style.opacity = '1';
        mapHub.style.transform = 'scale(1)';
    }
}

// 2. Smooth transition switch for first-time visitors
if (arrowBtn && welcomeScreen && mapHub) {
    arrowBtn.addEventListener('click', () => {
        welcomeScreen.style.opacity = '0';
        welcomeScreen.style.visibility = 'hidden';
        
        // Wait for the 800ms fade-out to finish, then fully remove it from layout
        setTimeout(() => {
            welcomeScreen.style.display = 'none';
            mapHub.style.display = 'block';
            
            // Minor timeout allows the browser to register display changes before animating opacity
            setTimeout(() => {
                mapHub.style.opacity = '1';
                mapHub.style.transform = 'scale(1)';
            }, 40);
        }, 800); 
    });
}

// 3. Toggle Expandable Summaries independently
summaryToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
        const hiddenBox = toggle.nextElementSibling;
        
        if (hiddenBox) {
            toggle.classList.toggle('expanded');
            hiddenBox.classList.toggle('visible');
        }
    });
});