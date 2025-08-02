document.addEventListener('DOMContentLoaded', () => {
    welcomeMessage();
});

// Function to display a welcome message
// This function prompts the user for their name and updates the welcome speech element
function welcomeMessage() {
    const popup = prompt('Please enter your name:');
    const welcomeElement = document.getElementById('welcome-speech');

    if (popup) {
        welcomeElement.textContent = popup;
    } else {
        welcomeElement.textContent = 'Guest';
    }
}

// Function to validate the form input and display the values
function validateForm() {
    const nameInput = document.getElementById('name-input');
    const emailInput = document.getElementById('email-input');
    const phoneInput = document.getElementById('phone-input');
    const messageInput = document.getElementById('message-input');
    const resultElement = document.getElementById('result-form');

    // Simple validation for required fields
    if (nameInput.value.trim() === '' || emailInput.value.trim() === '' || messageInput.value.trim() === '') {
        alert('Name, Email, and Message fields cannot be empty!');
        return;
    }
    
    // Email format validation (simple regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
        alert('Please enter a valid email address!');
        return;
    }

    // Phone number validation (optional, simple check for numbers)
    if (phoneInput.value.trim() !== '' && !/^[0-9]+$/.test(phoneInput.value.trim())) {
        alert('Phone number must contain only digits!');
        return;
    }

    // Get current date and time
    const now = new Date();
    const date = now.toLocaleDateString('id-ID');
    const time = now.toLocaleTimeString('id-ID');

    // Display the submitted values
    resultElement.textContent = `
        Current Time: ${date} ${time}
        ---------------------------
        Name: ${nameInput.value}
        Email: ${emailInput.value}
        No. HP: ${phoneInput.value}
        Message: ${messageInput.value}
    `;

    // Clear the form after submission (optional)
    document.getElementById('message-form').reset();
}