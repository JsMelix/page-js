// JavaScript Metaverse - Interactive Learning Platform

// Challenge Data
const challenges = [
    {
        id: 1,
        title: "Hello, Metaverse!",
        description: "Welcome to the JS Metaverse! Your first mission is to create a simple greeting. Write code that displays 'Hello, Metaverse!' in the console.",
        difficulty: "easy",
        tags: ["console", "basics"],
        starterCode: "// Write your code below\n",
        hint: "Use console.log() to print messages to the console. Example: console.log('your message');",
        solution: "console.log('Hello, Metaverse!');",
        test: (output) => output.includes("Hello, Metaverse!")
    },
    {
        id: 2,
        title: "Variable Vault",
        description: "In the metaverse, you need to store energy values. Create a variable called 'energy' and assign it the value 100. Then log it to the console.",
        difficulty: "easy",
        tags: ["variables", "let", "const"],
        starterCode: "// Create your variable below\n",
        hint: "Use 'let' or 'const' to declare a variable. Example: let energy = 100;",
        solution: "let energy = 100;\nconsole.log(energy);",
        test: (output) => output.includes("100")
    },
    {
        id: 3,
        title: "String Synthesis",
        description: "Combine two strings to create a welcome message. Create variables 'firstName' and 'lastName', then log the full name.",
        difficulty: "easy",
        tags: ["strings", "concatenation"],
        starterCode: "// Create your variables and combine them\n",
        hint: "You can combine strings using the + operator or template literals. Example: firstName + ' ' + lastName",
        solution: "let firstName = 'Neo';\nlet lastName = 'Coder';\nconsole.log(firstName + ' ' + lastName);",
        test: (output) => output.trim().split(' ').length >= 2
    },
    {
        id: 4,
        title: "Array Adventure",
        description: "Create an array called 'powerUps' with at least 3 items. Log the entire array and then log the second item.",
        difficulty: "easy",
        tags: ["arrays", "indexing"],
        starterCode: "// Create your array below\n",
        hint: "Arrays are created with square brackets []. Access items using index: arrayName[1] for the second item.",
        solution: "let powerUps = ['speed', 'strength', 'shield'];\nconsole.log(powerUps);\nconsole.log(powerUps[1]);",
        test: (output) => {
            const lines = output.split('\n').filter(l => l.trim());
            return lines.length >= 2;
        }
    },
    {
        id: 5,
        title: "Function Factory",
        description: "Create a function called 'addEnergy' that takes one parameter and adds it to a base energy of 50. Call the function with 25 and log the result.",
        difficulty: "medium",
        tags: ["functions", "parameters"],
        starterCode: "// Create your function below\n",
        hint: "Functions are created with the 'function' keyword. Example: function addEnergy(amount) { return 50 + amount; }",
        solution: "function addEnergy(amount) {\n  return 50 + amount;\n}\nconsole.log(addEnergy(25));",
        test: (output) => output.includes("75")
    },
    {
        id: 6,
        title: "Condition Command",
        description: "Write an if-else statement. If a variable 'score' is greater than 50, log 'Level Up!', otherwise log 'Keep Trying!'. Set score to 75.",
        difficulty: "medium",
        tags: ["conditionals", "if-else"],
        starterCode: "// Write your conditional below\n",
        hint: "Use if(score > 50) { ... } else { ... } structure.",
        solution: "let score = 75;\nif(score > 50) {\n  console.log('Level Up!');\n} else {\n  console.log('Keep Trying!');\n}",
        test: (output) => output.includes("Level Up!")
    },
    {
        id: 7,
        title: "Loop Legion",
        description: "Use a for loop to count from 1 to 5. Log each number to the console.",
        difficulty: "medium",
        tags: ["loops", "for"],
        starterCode: "// Write your loop below\n",
        hint: "A for loop looks like: for(let i = 1; i <= 5; i++) { console.log(i); }",
        solution: "for(let i = 1; i <= 5; i++) {\n  console.log(i);\n}",
        test: (output) => {
            const numbers = output.match(/\d+/g);
            return numbers && numbers.length === 5 && numbers[0] === '1' && numbers[4] === '5';
        }
    },
    {
        id: 8,
        title: "Object Odyssey",
        description: "Create an object called 'player' with properties: name, level, and health. Log the player's name and level.",
        difficulty: "medium",
        tags: ["objects", "properties"],
        starterCode: "// Create your object below\n",
        hint: "Objects use curly braces {}. Example: let player = { name: 'Hero', level: 5 };",
        solution: "let player = {\n  name: 'Hero',\n  level: 5,\n  health: 100\n};\nconsole.log(player.name);\nconsole.log(player.level);",
        test: (output) => {
            const lines = output.split('\n').filter(l => l.trim());
            return lines.length >= 2;
        }
    },
    {
        id: 9,
        title: "Array Methods Mastery",
        description: "Create an array of numbers [1, 2, 3, 4, 5]. Use the map method to double each number and log the result.",
        difficulty: "hard",
        tags: ["arrays", "map", "methods"],
        starterCode: "// Use array methods below\n",
        hint: "The map method transforms each element. Example: array.map(num => num * 2)",
        solution: "let numbers = [1, 2, 3, 4, 5];\nlet doubled = numbers.map(num => num * 2);\nconsole.log(doubled);",
        test: (output) => output.includes("2") && output.includes("4") && output.includes("6") && output.includes("8") && output.includes("10")
    },
    {
        id: 10,
        title: "Promise Portal",
        description: "Create a simple Promise that resolves after simulating a delay. Log 'Loading...' immediately, then log 'Complete!' when the promise resolves.",
        difficulty: "hard",
        tags: ["promises", "async"],
        starterCode: "// Create your promise below\n",
        hint: "Use new Promise((resolve) => { setTimeout(() => resolve(), 100); }).then(() => console.log('Complete!'));",
        solution: "console.log('Loading...');\nnew Promise((resolve) => {\n  setTimeout(() => resolve(), 100);\n}).then(() => console.log('Complete!'));",
        test: (output) => output.includes("Loading...") && output.includes("Complete!")
    }
];

// Achievements Data
const achievementsData = [
    { id: 1, name: "First Steps", desc: "Complete your first challenge", icon: "🌟", requirement: 1 },
    { id: 2, name: "Quick Learner", desc: "Complete 3 challenges", icon: "⚡", requirement: 3 },
    { id: 3, name: "Code Warrior", desc: "Complete 5 challenges", icon: "⚔️", requirement: 5 },
    { id: 4, name: "JS Master", desc: "Complete all challenges", icon: "👑", requirement: 10 },
    { id: 5, name: "Bug Hunter", desc: "Submit a correct solution on first try", icon: "🐛", requirement: 1 },
    { id: 6, name: "Speed Coder", desc: "Complete a challenge in under 2 minutes", icon: "🏃", requirement: 1 }
];

// State Management
let userProgress = {
    completedChallenges: [],
    stars: 0,
    streak: 0,
    lastLogin: null,
    skillLevels: {
        basics: 0,
        variables: 0,
        functions: 0,
        arrays: 0,
        objects: 0,
        async: 0
    },
    achievements: [],
    challengeAttempts: {}
};

// Load progress from localStorage
function loadProgress() {
    const saved = localStorage.getItem('jsMetaverseProgress');
    if (saved) {
        userProgress = JSON.parse(saved);
    }
    updateStats();
}

// Save progress to localStorage
function saveProgress() {
    localStorage.setItem('jsMetaverseProgress', JSON.stringify(userProgress));
}

// Current challenge state
let currentChallenge = null;
let challengeStartTime = null;

// DOM Elements
const challengeGrid = document.getElementById('challengeGrid');
const challengeModal = document.getElementById('challengeModal');
const modalTitle = document.getElementById('modalTitle');
const modalDifficulty = document.getElementById('modalDifficulty');
const modalDescription = document.getElementById('modalDescription');
const modalHint = document.getElementById('modalHint');
const codeEditor = document.getElementById('codeEditor');
const consoleOutput = document.getElementById('consoleOutput');
const runBtn = document.getElementById('runBtn');
const submitBtn = document.getElementById('submitBtn');
const hintBtn = document.getElementById('hintBtn');
const modalClose = document.getElementById('modalClose');
const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');

// Initialize the application
function init() {
    createParticles();
    renderChallenges();
    renderAchievements();
    renderSkillBars();
    loadProgress();
    setupEventListeners();
    checkStreak();
}

// Create floating particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        
        // Random neon colors
        const colors = ['#00f2fe', '#f093fb', '#f5576c', '#43e97b', '#fee140'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = color;
        particle.style.boxShadow = `0 0 10px ${color}`;
        
        particlesContainer.appendChild(particle);
    }
}

// Render challenge cards
function renderChallenges() {
    challengeGrid.innerHTML = '';
    
    challenges.forEach((challenge, index) => {
        const card = document.createElement('div');
        card.className = 'challenge-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        const isCompleted = userProgress.completedChallenges.includes(challenge.id);
        if (isCompleted) {
            card.classList.add('completed');
        }
        
        card.innerHTML = `
            <div class="challenge-card-header">
                <span class="challenge-number">${String(index + 1).padStart(2, '0')}</span>
                <span class="difficulty-badge difficulty-${challenge.difficulty}">${challenge.difficulty}</span>
            </div>
            <h3>${challenge.title}</h3>
            <p>${challenge.description.substring(0, 100)}...</p>
            <div class="challenge-tags">
                ${challenge.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        `;
        
        card.addEventListener('click', () => openChallenge(challenge));
        challengeGrid.appendChild(card);
    });
}

// Open challenge modal
function openChallenge(challenge) {
    currentChallenge = challenge;
    challengeStartTime = Date.now();
    
    modalTitle.textContent = challenge.title;
    modalDifficulty.textContent = challenge.difficulty;
    modalDifficulty.className = `difficulty-badge difficulty-${challenge.difficulty}`;
    modalDescription.textContent = challenge.description;
    codeEditor.value = challenge.starterCode;
    modalHint.textContent = `💡 Hint: ${challenge.hint}`;
    modalHint.classList.remove('visible');
    
    clearConsole();
    challengeModal.classList.add('active');
    
    // Focus on editor
    setTimeout(() => codeEditor.focus(), 100);
}

// Close modal
function closeModal() {
    challengeModal.classList.remove('active');
    currentChallenge = null;
}

// Clear console
function clearConsole() {
    consoleOutput.innerHTML = '<span class="console-prompt">></span><span class="console-placeholder">Your output will appear here...</span>';
}

// Execute code
function executeCode() {
    const code = codeEditor.value;
    let output = '';
    let error = null;
    
    // Capture console.log
    const originalLog = console.log;
    const logs = [];
    
    console.log = function(...args) {
        logs.push(args.map(arg => {
            if (typeof arg === 'object') {
                return JSON.stringify(arg);
            }
            return String(arg);
        }).join(' '));
    };
    
    try {
        // Execute user code
        eval(code);
        output = logs.join('\n');
    } catch (e) {
        error = e.message;
    } finally {
        console.log = originalLog;
    }
    
    return { output, error };
}

// Display output in console
function displayOutput(output, error) {
    consoleOutput.innerHTML = '<span class="console-prompt">></span>';
    
    if (error) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'console-error';
        errorDiv.textContent = `Error: ${error}`;
        consoleOutput.appendChild(errorDiv);
    } else if (output) {
        const outputDiv = document.createElement('div');
        outputDiv.className = 'console-output';
        outputDiv.textContent = output;
        consoleOutput.appendChild(outputDiv);
    } else {
        const placeholder = document.createElement('span');
        placeholder.className = 'console-placeholder';
        placeholder.textContent = 'Code executed (no output)';
        consoleOutput.appendChild(placeholder);
    }
}

// Run code button
runBtn.addEventListener('click', () => {
    const { output, error } = executeCode();
    displayOutput(output, error);
});

// Submit solution
submitBtn.addEventListener('click', () => {
    if (!currentChallenge) return;
    
    const { output, error } = executeCode();
    
    if (error) {
        displayOutput('', error);
        shakeElement(submitBtn);
        return;
    }
    
    // Test the solution
    const isCorrect = currentChallenge.test(output);
    
    if (isCorrect) {
        // Success!
        displayOutput(output, null);
        
        // Check if already completed
        if (!userProgress.completedChallenges.includes(currentChallenge.id)) {
            // Add to completed
            userProgress.completedChallenges.push(currentChallenge.id);
            
            // Add stars based on difficulty
            const starValues = { easy: 1, medium: 2, hard: 3 };
            userProgress.stars += starValues[currentChallenge.difficulty];
            
            // Update skill levels
            currentChallenge.tags.forEach(tag => {
                if (userProgress.skillLevels.hasOwnProperty(tag)) {
                    userProgress.skillLevels[tag] = Math.min(100, userProgress.skillLevels[tag] + 20);
                }
            });
            
            // Track attempt for achievements
            const attempts = userProgress.challengeAttempts[currentChallenge.id] || 0;
            if (attempts === 0) {
                // First try success - Bug Hunter achievement
                if (!userProgress.achievements.includes(5)) {
                    userProgress.achievements.push(5);
                    showAchievementNotification(5);
                }
            }
            
            // Check time for Speed Coder
            const timeTaken = (Date.now() - challengeStartTime) / 1000 / 60; // in minutes
            if (timeTaken < 2 && !userProgress.achievements.includes(6)) {
                userProgress.achievements.push(6);
                showAchievementNotification(6);
            }
            
            saveProgress();
            updateStats();
            renderChallenges();
            renderSkillBars();
            checkAchievements();
            
            // Show success animation
            showModalSuccess();
        } else {
            // Already completed
            alert('🎉 You\'ve already completed this challenge! Great job!');
        }
    } else {
        // Incorrect
        displayOutput(output, null);
        shakeElement(submitBtn);
        
        // Track attempt
        userProgress.challengeAttempts[currentChallenge.id] = 
            (userProgress.challengeAttempts[currentChallenge.id] || 0) + 1;
        
        const feedbackDiv = document.createElement('div');
        feedbackDiv.className = 'console-error';
        feedbackDiv.textContent = '❌ Not quite right. Keep trying! Check the requirements and hints.';
        consoleOutput.appendChild(feedbackDiv);
    }
    
    saveProgress();
});

// Show hint
hintBtn.addEventListener('click', () => {
    modalHint.classList.add('visible');
});

// Modal close button
modalClose.addEventListener('click', closeModal);

// Close modal on outside click
challengeModal.addEventListener('click', (e) => {
    if (e.target === challengeModal) {
        closeModal();
    }
});

// Navigation
navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const sectionId = btn.dataset.section;
        
        // Update active button
        navBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update active section
        sections.forEach(section => {
            section.classList.remove('active');
            if (section.id === sectionId) {
                section.classList.add('active');
            }
        });
        
        // Refresh stats if going to progress section
        if (sectionId === 'progress') {
            updateStats();
            renderSkillBars();
            renderAchievements();
        }
    });
});

// Update statistics
function updateStats() {
    document.getElementById('totalCompleted').textContent = userProgress.completedChallenges.length;
    document.getElementById('totalStars').textContent = userProgress.stars;
    document.getElementById('currentStreak').textContent = userProgress.streak;
    
    const completionRate = challenges.length > 0 
        ? Math.round((userProgress.completedChallenges.length / challenges.length) * 100)
        : 0;
    document.getElementById('completionRate').textContent = `${completionRate}%`;
}

// Render skill bars
function renderSkillBars() {
    const skillBarsContainer = document.getElementById('skillBars');
    skillBarsContainer.innerHTML = '';
    
    const skills = [
        { key: 'basics', name: 'Basics' },
        { key: 'variables', name: 'Variables' },
        { key: 'functions', name: 'Functions' },
        { key: 'arrays', name: 'Arrays' },
        { key: 'objects', name: 'Objects' },
        { key: 'async', name: 'Async' }
    ];
    
    skills.forEach(skill => {
        const level = userProgress.skillLevels[skill.key] || 0;
        const bar = document.createElement('div');
        bar.className = 'skill-bar';
        bar.innerHTML = `
            <span class="skill-name">${skill.name}</span>
            <div class="bar-container">
                <div class="bar-fill" style="width: ${level}%"></div>
            </div>
            <span class="skill-percent">${level}%</span>
        `;
        skillBarsContainer.appendChild(bar);
    });
}

// Render achievements
function renderAchievements() {
    const achievementsGrid = document.getElementById('achievementsGrid');
    achievementsGrid.innerHTML = '';
    
    achievementsData.forEach(achievement => {
        const isUnlocked = userProgress.achievements.includes(achievement.id);
        const card = document.createElement('div');
        card.className = `achievement-card ${isUnlocked ? 'unlocked' : 'locked'}`;
        card.innerHTML = `
            <div class="achievement-icon">${achievement.icon}</div>
            <div class="achievement-name">${achievement.name}</div>
            <div class="achievement-desc">${achievement.desc}</div>
        `;
        achievementsGrid.appendChild(card);
    });
}

// Check achievements
function checkAchievements() {
    const completedCount = userProgress.completedChallenges.length;
    
    achievementsData.forEach(achievement => {
        if (!userProgress.achievements.includes(achievement.id)) {
            if (completedCount >= achievement.requirement) {
                userProgress.achievements.push(achievement.id);
                showAchievementNotification(achievement.id);
            }
        }
    });
    
    saveProgress();
    renderAchievements();
}

// Show achievement notification
function showAchievementNotification(achievementId) {
    const achievement = achievementsData.find(a => a.id === achievementId);
    if (!achievement) return;
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'achievement-notification';
    notification.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #fee140 0%, #f093fb 100%);
            padding: 20px 30px;
            border-radius: 15px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.5);
            z-index: 2000;
            animation: slideInRight 0.5s ease-out;
            color: #0a0e27;
        ">
            <div style="font-size: 2rem; margin-bottom: 5px;">${achievement.icon}</div>
            <div style="font-weight: bold; font-size: 1.2rem;">Achievement Unlocked!</div>
            <div style="font-size: 0.9rem;">${achievement.name}</div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Show modal success
function showModalSuccess() {
    const modalContent = document.querySelector('.modal-content');
    modalContent.classList.add('success-animation');
    
    setTimeout(() => {
        modalContent.classList.remove('success-animation');
        closeModal();
    }, 600);
}

// Shake element on error
function shakeElement(element) {
    element.classList.add('error-shake');
    setTimeout(() => element.classList.remove('error-shake'), 500);
}

// Check and update streak
function checkStreak() {
    const today = new Date().toDateString();
    
    if (userProgress.lastLogin !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        
        if (userProgress.lastLogin === yesterday.toDateString()) {
            userProgress.streak++;
        } else if (userProgress.lastLogin !== today) {
            userProgress.streak = 1;
        }
        
        userProgress.lastLogin = today;
        saveProgress();
    }
}

// Setup event listeners
function setupEventListeners() {
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + Enter to run code
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && challengeModal.classList.contains('active')) {
            e.preventDefault();
            runBtn.click();
        }
        
        // Escape to close modal
        if (e.key === 'Escape' && challengeModal.classList.contains('active')) {
            closeModal();
        }
    });
    
    // Auto-save code
    codeEditor.addEventListener('input', () => {
        if (currentChallenge) {
            localStorage.setItem(`challenge_${currentChallenge.id}_code`, codeEditor.value);
        }
    });
    
    // Load saved code when opening challenge
    const observer = new MutationObserver(() => {
        if (currentChallenge && challengeModal.classList.contains('active')) {
            const savedCode = localStorage.getItem(`challenge_${currentChallenge.id}_code`);
            if (savedCode && codeEditor.value === currentChallenge.starterCode) {
                codeEditor.value = savedCode;
            }
        }
    });
    
    observer.observe(challengeModal, { attributes: true, attributeFilter: ['class'] });
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', init);
