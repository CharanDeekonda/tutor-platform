document.addEventListener('DOMContentLoaded', () => {
    const userDisplay = document.getElementById('userDisplay');
    const welcomeMessage = document.getElementById('welcomeMessage');
    const coursesContainer = document.getElementById('courses-container');
    const logoutBtn = document.getElementById('logoutBtn');

    const loggedInUserJSON = localStorage.getItem('loggedInUser');

    if (!loggedInUserJSON) {
        window.location.href = 'login.html';
        return; 
    }

    const user = JSON.parse(loggedInUserJSON);
    if (user && user.fullName) {
        userDisplay.textContent = `Hello, ${user.fullName.split(' ')[0]}`;
    } else {
        userDisplay.textContent = 'Hello, User';
    }
    if (user && user.fullName) {
        welcomeMessage.textContent = `Welcome, ${user.fullName}!`;
    }

    coursesContainer.innerHTML = ''; 
    if (user.courses && user.courses.length > 0) {
        user.courses.forEach(courseName => {
            const courseCard = document.createElement('div');
            courseCard.className = 'course-card';

            courseCard.innerHTML = `
                <h3>${courseName}</h3>
                <p>Access materials, join sessions, and track your progress.</p>
                <a href="course-details.html" class="course-btn">Go to Course</a>
            `;

            coursesContainer.appendChild(courseCard);
        });
    } else {

        coursesContainer.innerHTML = '<p>You are not enrolled in any courses yet.</p>';
    }


    logoutBtn.addEventListener('click', () => {
        // Remove the user
        localStorage.removeItem('loggedInUser');
        //back to the login page.
        window.location.href = 'login.html';
    });
});

