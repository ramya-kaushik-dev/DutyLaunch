// Default feedback messages for each role
const feedbackTemplates = {
    client: "Our collaboration with Duty Launch was smooth and well-structured. Their approach to planning, implementation, and reporting made the project efficient and impactful",
    employee: "Working at Duty Launch gives my role meaning. Every day, I see how our work directly impacts lives. The organization promotes collaboration, learning, and accountability while maintaining a strong ethical foundation",
    trainer: "The curriculum is practical, industry-aligned, and learner-friendly. Participants show visible progress in both technical competence and confidence",
    website: "The Duty Launch website clearly communicates its mission, programs, and impact. The navigation is simple, and the information is transparent and trustworthy",
    user: "My experience with Duty Launch has been very positive, both in terms of their services and the website. The platform made it easy to understand the programs, and the on-ground support matched what was communicated online"
};

// Role change handler - Update description with default template
document.getElementById('role').addEventListener('change', function() {
    const selectedRole = this.value;
    const descriptionField = document.getElementById('description');
    
    if (selectedRole && feedbackTemplates[selectedRole]) {
        descriptionField.placeholder = feedbackTemplates[selectedRole];
        descriptionField.value = feedbackTemplates[selectedRole];
    } else {
        descriptionField.placeholder = 'Share your feedback...';
        descriptionField.value = '';
    }
});

// Form submission
document.getElementById('feedbackForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const role = document.getElementById('role').value;
    const rating = document.getElementById('rating').value;
    const description = document.getElementById('description').value.trim();
    
    // Validate form
    if (!name || !role || !rating || !description) {
        showError();
        return;
    }
    
    // Prepare feedback data
    const feedbackData = {
        name: name,
        role: role,
        rating: rating,
        description: description,
        timestamp: new Date().toISOString()
    };
    
    // Log feedback (in a real application, this would be sent to a server)
    console.log('Feedback submitted:', feedbackData);
    
    // Store in localStorage for demonstration
    let feedbackList = JSON.parse(localStorage.getItem('feedbackList')) || [];
    feedbackList.push(feedbackData);
    localStorage.setItem('feedbackList', JSON.stringify(feedbackList));
    
    // Show success message
    showSuccess();
    
    // Reset form after 2 seconds
    setTimeout(() => {
        resetForm();
    }, 2000);
});

// Show success message
function showSuccess() {
    const successMsg = document.getElementById('successMessage');
    const errorMsg = document.getElementById('errorMessage');
    
    errorMsg.style.display = 'none';
    successMsg.style.display = 'block';
    successMsg.style.animation = 'slideInUp 0.3s ease-out';
}

// Show error message
function showError() {
    const errorMsg = document.getElementById('errorMessage');
    const successMsg = document.getElementById('successMessage');
    
    successMsg.style.display = 'none';
    errorMsg.style.display = 'block';
    errorMsg.style.animation = 'slideInUp 0.3s ease-out';
}

// Reset form
function resetForm() {
    document.getElementById('feedbackForm').reset();
    document.getElementById('successMessage').style.display = 'none';
    document.getElementById('description').value = '';
    document.getElementById('description').placeholder = 'Share your feedback...';
}
