document.addEventListener('DOMContentLoaded', async () => {
    const userDisplay = document.getElementById('userDisplay');
    const courseDetailsContainer = document.getElementById('course-details-container');

    const loggedInUserJSON = localStorage.getItem('loggedInUser');
    const selectedCourses = JSON.parse(loggedInUserJSON)?.courses || [];

    if (!loggedInUserJSON) {
        window.location.href = 'login.html';
        return;
    }

    const user = JSON.parse(loggedInUserJSON);
    if (user && user.fullName) {
        userDisplay.textContent = `Hello, ${user.fullName.split(' ')[0]}`;
    }

    courseDetailsContainer.innerHTML = ''; 

    const pageTitle = document.createElement('h1');
    pageTitle.className = 'page-title';
    pageTitle.textContent = 'Your Enrolled Courses';
    courseDetailsContainer.appendChild(pageTitle);

    const backButton = document.createElement('a');
    backButton.href = 'dashboard.html';
    backButton.className = 'back-to-dashboard';
    backButton.textContent = '<- Back to Dashboard';
    courseDetailsContainer.appendChild(backButton);


    if (selectedCourses.length === 0) {
        courseDetailsContainer.innerHTML += '<p>You are not enrolled in any courses.</p>';
        return;
    }

    try {
        const [coursesResponse, tutorsResponse] = await Promise.all([
            fetch('http://localhost:3001/courses'),
            fetch('http://localhost:3001/tutors')
        ]);
        const allCourses = await coursesResponse.json();
        const allTutors = await tutorsResponse.json();

        selectedCourses.forEach(courseId => {
            const courseData = allCourses.find(c => c.id === courseId);
            if (!courseData) return;

            const tutorData = allTutors.find(t => t.id === courseData.tutorId);

            const courseSection = document.createElement('section');
            courseSection.className = 'course-section';

            let tutorHtml = '<p>Tutor information not available.</p>';
            if (tutorData) {
                tutorHtml = `
                    <div class="tutor-profile">
                        <img src="${tutorData.image}" alt="Profile picture of ${tutorData.name}" class="tutor-img">
                        <div class="tutor-info">
                            <h3 class="tutor-name">${tutorData.name}</h3>
                            <p class="tutor-field">${tutorData.field}</p>
                        </div>
                    </div>
                    <p class="tutor-bio">${tutorData.bio}</p>
                `;
            }

            courseSection.innerHTML = `
                <h2 class="course-title">${courseData.title}</h2>
                <p class="course-description">${courseData.description}</p>
                <div class="tutor-details">
                    <h4>About Your Tutor</h4>
                    ${tutorHtml}
                </div>
                <a href="${courseData.Link}" target="_blank" class="join-session-btn">Join Session</a>
            `;
            courseDetailsContainer.appendChild(courseSection);
        });

    } catch (error) {
        console.error('Failed to fetch course details:', error);
        courseDetailsContainer.innerHTML = '<p>Error loading course details. Please try again later.</p>';
    }
});
