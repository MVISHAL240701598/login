document.addEventListener('DOMContentLoaded', () => {
    // ---- Global Configuration ----
    // You can easily change the project title here, and it will update across pages
    const PROJECT_TITLE = "My Awesome Project";
    
    // Update the title elements if they exist
    const titleElements = document.querySelectorAll('#project-title');
    titleElements.forEach(el => {
        el.textContent = PROJECT_TITLE;
    });

    // Update document title
    if (document.title.includes("My Awesome Project")) {
        document.title = document.title.replace("My Awesome Project", PROJECT_TITLE);
    }

    // ---- Login Page Logic ----
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        // Check if already logged in
        if (sessionStorage.getItem('isLoggedIn') === 'true') {
            window.location.href = 'dashboard.html';
        }

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const passwordInput = document.getElementById('password').value;
            const errorMessage = document.getElementById('error-message');
            
            // Simple password check (no database)
            if (passwordInput === 'demo123') {
                // Success: Save login state to session storage
                sessionStorage.setItem('isLoggedIn', 'true');
                // Redirect to dashboard
                window.location.href = 'dashboard.html';
            } else {
                // Failure: Show error
                errorMessage.textContent = 'Invalid password. Please try demo123.';
                errorMessage.classList.add('show');
                
                // Remove animation class after it completes to allow re-triggering
                setTimeout(() => {
                    errorMessage.classList.remove('show');
                }, 400);
            }
        });
    }

    // ---- Dashboard Page Logic ----
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        // Check if NOT logged in
        if (sessionStorage.getItem('isLoggedIn') !== 'true') {
            // Redirect to login page
            window.location.href = 'index.html';
        }

        logoutBtn.addEventListener('click', () => {
            // Clear session storage and redirect
            sessionStorage.removeItem('isLoggedIn');
            window.location.href = 'index.html';
        });
    }
});
