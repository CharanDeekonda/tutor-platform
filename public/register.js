document.addEventListener('DOMContentLoaded', function() {
    const yearSelect = document.getElementById('passingYear');
    if (yearSelect) {
        const currentYear = new Date().getFullYear();
        for (let year = currentYear + 10; year >= currentYear - 10; year--) {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year;
            yearSelect.appendChild(option);
        }
    }

    // Form 
    const registrationForm = document.getElementById('registrationForm');
    registrationForm.addEventListener('submit', async function(event) {
        event.preventDefault();

        const email = document.getElementById('email').value;
        try {
            //email check
            const checkResponse = await fetch(`http://localhost:3001/students?email=${email}`);
            const existingUsers = await checkResponse.json();

            if (existingUsers.length > 0) {
                // is found?
                alert('An account with this email already exists. Please log in.');
                window.location.href = 'login.html';
                return; // Stop 
            }

            const formData = new FormData(registrationForm);
            const studentData = {};
            formData.forEach((value, key) => {
                if (key === 'courses') {
                    if (!studentData[key]) {
                        studentData[key] = [];//courses
                    }
                    studentData[key].push(value); //add course
                } else {
                    studentData[key] = value;
                }
            });

            const postResponse = await fetch('http://localhost:3001/students', {
                method: 'POST', //'POST' to create new data.
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(studentData), 
            });

            if (postResponse.ok) {
                const newUser = await postResponse.json();
                localStorage.setItem('loggedInUser', JSON.stringify(newUser));
                window.location.href = 'dashboard.html';
            } else {
                alert('Failed to register. Please try again.');
            }
        } catch (error) {
            console.error('Registration error:', error);
            alert('An error occurred. Make sure the JSON server is running and accessible.');
        }
    });
});

