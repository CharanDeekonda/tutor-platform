document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    if (localStorage.getItem('loggedInUser')) {
        window.location.href = 'dashboard.html'; //dashboard.
        return; 
    }

    loginForm.addEventListener('submit', async function(event) {
        event.preventDefault(); 
        const email = document.getElementById('email').value;

        try {
            // API Call
            const response = await fetch(`http://localhost:3001/students?email=${email}`);
            const users = await response.json();
            if (users.length > 0) {
                const user = users[0]; 
                localStorage.setItem('loggedInUser', JSON.stringify(user));
                // dashboard.
                window.location.href = 'dashboard.html';
            } else {
                // FAILURE
                alert('No account found with this email. Please register first.');
            }
        } catch (error) {
            // Error Handling 
            console.error('Login error:', error);
            alert('Could not connect to the server. Please make sure it is running.');
        }
    });
});

