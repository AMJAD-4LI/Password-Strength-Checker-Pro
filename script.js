// DOM Elements
const passwordInput = document.getElementById('passwordInput');
const toggleIcon = document.getElementById('toggleIcon');
const segments = [
    document.getElementById('segment1'),
    document.getElementById('segment2'),
    document.getElementById('segment3'),
    document.getElementById('segment4'),
    document.getElementById('segment5')
];
const strengthText = document.getElementById('strengthText');
const strengthCheck = document.getElementById('strengthCheck');
const checklistItems = {
    length: document.getElementById('checkLength'),
    uppercase: document.getElementById('checkUppercase'),
    lowercase: document.getElementById('checkLowercase'),
    number: document.getElementById('checkNumber'),
    special: document.getElementById('checkSpecial')
};
const scoreCircle = document.getElementById('scoreCircle');
const scoreValue = document.getElementById('scoreValue');
const scoreLabel = document.getElementById('scoreLabel');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');

// Toggle Password Visibility
toggleIcon.parentElement.addEventListener('click', () => {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    toggleIcon.classList.toggle('bi-eye');
    toggleIcon.classList.toggle('bi-eye-slash');
});

// Password Strength Checker
passwordInput.addEventListener('input', checkPasswordStrength);

function checkPasswordStrength() {
    const password = passwordInput.value;
    
    // Check each criteria
    const hasLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    // Update checklist
    updateChecklist('length', hasLength);
    updateChecklist('uppercase', hasUppercase);
    updateChecklist('lowercase', hasLowercase);
    updateChecklist('number', hasNumber);
    updateChecklist('special', hasSpecial);
    
    // Calculate score
    let score = 0;
    if (hasLength) score += 20;
    if (hasUppercase) score += 20;
    if (hasLowercase) score += 20;
    if (hasNumber) score += 20;
    if (hasSpecial) score += 20;
    
    // Update score circle
    updateScore(score);
    
    // Update strength bar
    updateStrengthBar(score, password.length);
}

function updateChecklist(item, isMet) {
    if (isMet) {
        checklistItems[item].classList.add('met');
    } else {
        checklistItems[item].classList.remove('met');
    }
}

function updateScore(score) {
    scoreValue.textContent = `${score}%`;
    
    // Update circle progress
    const circumference = 339.292;
    const offset = circumference - (score / 100) * circumference;
    scoreCircle.style.strokeDashoffset = offset;
    
    // Update score label and color
    if (score <= 20) {
        scoreLabel.textContent = 'Poor';
        scoreCircle.style.stroke = '#ef4444';
    } else if (score <= 40) {
        scoreLabel.textContent = 'Weak';
        scoreCircle.style.stroke = '#f97316';
    } else if (score <= 60) {
        scoreLabel.textContent = 'Fair';
        scoreCircle.style.stroke = '#eab308';
    } else if (score <= 80) {
        scoreLabel.textContent = 'Good';
        scoreCircle.style.stroke = '#84cc16';
    } else {
        scoreLabel.textContent = 'Excellent';
        scoreCircle.style.stroke = '#10b981';
    }
}

function updateStrengthBar(score, length) {
    // Reset all segments
    segments.forEach(segment => {
        segment.className = 'strength-segment';
    });
    
    if (length === 0) {
        strengthText.textContent = 'Too Short';
        strengthCheck.classList.remove('show');
        return;
    }
    
    // Activate segments based on score
    let activeSegments = 0;
    if (score <= 20) {
        activeSegments = 1;
        strengthText.textContent = 'Too Short';
    } else if (score <= 40) {
        activeSegments = 2;
        strengthText.textContent = 'Weak';
    } else if (score <= 60) {
        activeSegments = 3;
        strengthText.textContent = 'Fair';
    } else if (score <= 80) {
        activeSegments = 4;
        strengthText.textContent = 'Good';
    } else {
        activeSegments = 5;
        strengthText.textContent = 'Strong';
    }
    
    for (let i = 0; i < activeSegments; i++) {
        segments[i].classList.add(`active${activeSegments}`);
    }
    
    // Show checkmark for strong passwords
    if (score >= 80) {
        strengthCheck.classList.add('show');
    } else {
        strengthCheck.classList.remove('show');
    }
}

// Generate Password
generateBtn.addEventListener('click', generatePassword);

function generatePassword() {
    const length = 16;
    const charset = {
        uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
        lowercase: 'abcdefghijklmnopqrstuvwxyz',
        numbers: '0123456789',
        special: '!@#$%^&*()_+-=[]{}|;:,.<>?'
    };
    
    let password = '';
    
    // Ensure at least one of each type
    password += charset.uppercase[Math.floor(Math.random() * charset.uppercase.length)];
    password += charset.lowercase[Math.floor(Math.random() * charset.lowercase.length)];
    password += charset.numbers[Math.floor(Math.random() * charset.numbers.length)];
    password += charset.special[Math.floor(Math.random() * charset.special.length)];
    
    // Fill the rest with random characters
    const allChars = charset.uppercase + charset.lowercase + charset.numbers + charset.special;
    for (let i = password.length; i < length; i++) {
        password += allChars[Math.floor(Math.random() * allChars.length)];
    }
    
    // Shuffle the password
    password = password.split('').sort(() => Math.random() - 0.5).join('');
    
    passwordInput.value = password;
    passwordInput.type = 'text';
    toggleIcon.classList.remove('bi-eye');
    toggleIcon.classList.add('bi-eye-slash');
    
    // Trigger strength check
    checkPasswordStrength();
}

// Copy Password
copyBtn.addEventListener('click', copyPassword);

function copyPassword() {
    const password = passwordInput.value;
    
    if (!password) {
        alert('Please enter or generate a password first!');
        return;
    }
    
    navigator.clipboard.writeText(password).then(() => {
        // Change button text temporarily
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="bi bi-check"></i> Copied!';
        copyBtn.style.background = 'rgba(16, 185, 129, 0.4)';
        
        setTimeout(() => {
            copyBtn.innerHTML = originalText;
            copyBtn.style.background = 'rgba(16, 185, 129, 0.2)';
        }, 2000);
    }).catch(err => {
        alert('Failed to copy password. Please try again.');
        console.error('Copy failed:', err);
    });
}

// Initialize
checkPasswordStrength();
