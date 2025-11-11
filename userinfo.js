// Handle form submission
function handleSubmit(e) {
    e.preventDefault();
    
    // Collect all user information
    const userData = {
        fullName: document.getElementById('fullName').value,
        age: document.getElementById('age').value,
        gender: document.getElementById('gender').value,
        height: document.getElementById('height').value,
        weight: document.getElementById('weight').value,
        goal: document.querySelector('input[name="goal"]:checked').value,
        targetWeight: document.getElementById('targetWeight').value,
        additionalGoals: document.getElementById('additionalGoals').value
    };
    
    // Calculate BMI
    const heightInMeters = userData.height / 100;
    const bmi = (userData.weight / (heightInMeters * heightInMeters)).toFixed(1);
    userData.bmi = bmi;
    
    // Store user data (in real app, send to backend)
    console.log('User Data:', userData);
    
    // Show success message and redirect to dashboard
    alert(`Welcome ${userData.fullName}! Your profile has been created successfully.\n\nYour BMI: ${bmi}\nGoal: ${formatGoal(userData.goal)}\n\nRedirecting to your dashboard...`);
    
    // Redirect to dashboard with user data
    setTimeout(() => {
        window.location.href = `fitnessplan.html?name=${encodeURIComponent(userData.fullName)}&goal=${userData.goal}&bmi=${bmi}&target=${userData.targetWeight}`;
    }, 2000);
}

// Format goal text for display
function formatGoal(goal) {
    const goalMap = {
        'weight-loss': 'Weight Loss',
        'muscle-gain': 'Muscle Gain',
        'stay-fit': 'Stay Fit',
        'endurance': 'Build Endurance',
        'flexibility': 'Flexibility',
        'general-health': 'General Health'
    };
    return goalMap[goal] || goal;
}

// Auto-fill form for testing (remove in production)
function fillSampleData() {
    document.getElementById('fullName').value = 'John Doe';
    document.getElementById('age').value = '25';
    document.getElementById('gender').value = 'male';
    document.getElementById('height').value = '175';
    document.getElementById('weight').value = '75';
    document.getElementById('targetWeight').value = '70';
    document.querySelector('input[value="weight-loss"]').checked = true;
}
function calculateBMI() {
    const age = parseInt(document.getElementById('bmi-age').value);
    const gender = document.getElementById('bmi-gender').value;
    const weight = parseFloat(document.getElementById('bmi-weight').value);
    const height = parseFloat(document.getElementById('bmi-height').value);
    const resultDiv = document.getElementById('bmiResult');
    
    // Validation
    if (!age || !gender || !weight || !height) {
        resultDiv.innerHTML = '⚠️ Please fill in all fields';
        resultDiv.className = 'bmi-result show error';
        return;
    }
    
    if (age < 2 || age > 120) {
        resultDiv.innerHTML = '⚠️ Please enter a valid age (2-120 years)';
        resultDiv.className = 'bmi-result show error';
        return;
    }
    
    if (weight <= 0 || height <= 0) {
        resultDiv.innerHTML = '⚠️ Please enter valid weight and height values';
        resultDiv.className = 'bmi-result show error';
        return;
    }
    
    // Calculate BMI (convert height from cm to meters)
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    const bmiRounded = bmi.toFixed(1);
    
    // Determine category based on age and gender
    let category = '';
    let categoryClass = '';
    let advice = '';
    
    // For children and teenagers (2-19 years) - simplified approach
    if (age < 20) {
        if (bmi < 16) {
            category = 'Severely Underweight';
            categoryClass = 'underweight';
            advice = 'Consider consulting with a pediatrician or nutritionist for proper guidance.';
        } else if (bmi < 18.5) {
            category = 'Underweight';
            categoryClass = 'underweight';
            advice = 'You may need to gain weight. Consult a healthcare provider.';
        } else if (bmi < 23) {
            category = 'Normal Weight';
            categoryClass = 'normal';
            advice = 'You have a healthy weight for your age. Keep up the good work!';
        } else if (bmi < 27) {
            category = 'Overweight';
            categoryClass = 'overweight';
            advice = 'Consider a balanced diet and regular exercise. Consult a healthcare provider.';
        } else {
            category = 'Obese';
            categoryClass = 'obese';
            advice = 'Please consult with a healthcare provider for guidance.';
        }
    } 
    // For adults (20-64 years)
    else if (age >= 20 && age < 65) {
        // Standard adult BMI categories
        if (bmi < 16) {
            category = 'Severely Underweight';
            categoryClass = 'underweight';
            advice = 'Your BMI is significantly below normal. Please consult a doctor.';
        } else if (bmi < 18.5) {
            category = 'Underweight';
            categoryClass = 'underweight';
            advice = 'You may need to gain weight for optimal health. Consider consulting a nutritionist.';
        } else if (bmi < 25) {
            category = 'Normal Weight';
            categoryClass = 'normal';
            advice = 'Excellent! You have a healthy weight. Maintain it with balanced diet and exercise.';
        } else if (bmi < 30) {
            category = 'Overweight';
            categoryClass = 'overweight';
            advice = 'Consider adopting a healthier lifestyle with regular exercise and balanced nutrition.';
        } else if (bmi < 35) {
            category = 'Obese Class I';
            categoryClass = 'obese';
            advice = 'Your health may be at risk. Please consult a healthcare provider for a weight management plan.';
        } else if (bmi < 40) {
            category = 'Obese Class II';
            categoryClass = 'obese';
            advice = 'High health risk. Strongly recommend consulting with a healthcare provider immediately.';
        } else {
            category = 'Obese Class III';
            categoryClass = 'obese';
            advice = 'Very high health risk. Please seek medical advice immediately.';
        }
    } 
    // For seniors (65+ years) - slightly adjusted ranges
    else {
        if (bmi < 18.5) {
            category = 'Underweight';
            categoryClass = 'underweight';
            advice = 'Low weight can increase health risks for seniors. Consult your doctor.';
        } else if (bmi < 27) {
            category = 'Normal Weight';
            categoryClass = 'normal';
            advice = 'Good! For seniors, this range is generally healthy. Keep maintaining!';
        } else if (bmi < 32) {
            category = 'Overweight';
            categoryClass = 'overweight';
            advice = 'Slightly elevated. Discuss with your doctor about safe weight management.';
        } else {
            category = 'Obese';
            categoryClass = 'obese';
            advice = 'May increase health risks. Please consult with your healthcare provider.';
        }
    }
    
    // Gender-specific note
    let genderNote = '';
    if (gender === 'male') {
        genderNote = 'Note: Men typically have more muscle mass, which may result in a higher BMI.';
    } else {
        genderNote = 'Note: Women naturally have higher body fat percentage, which is normal and healthy.';
    }
    
    // Display result
    resultDiv.innerHTML = `
        <div class="bmi-value">${bmiRounded}</div>
        <div class="bmi-category">${category}</div>
        <div class="bmi-details">
            <p><strong>Age:</strong> ${age} years | <strong>Gender:</strong> ${gender.charAt(0).toUpperCase() + gender.slice(1)}</p>
            <p>${advice}</p>
            <p style="font-size: 12px; color: #666; margin-top: 10px;">${genderNote}</p>
        </div>
    `;
    resultDiv.className = `bmi-result show ${categoryClass}`;
}

// Optional: Allow Enter key to calculate
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('#bmi-age, #bmi-weight, #bmi-height');
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calculateBMI();
            }
        });
    });
});
// Uncomment the line below to auto-fill form for testing
// fillSampleData();