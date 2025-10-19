// Enhanced Car Game with Power-ups, Achievements, and More!
const carBrands = [
    { name: 'Lamborghini', logo: 'logos/lamborghini.png', fact: 'Founded in 1963 by Ferruccio Lamborghini, who was originally a tractor manufacturer!' },
    { name: 'Alfa Romeo', logo: 'logos/alfaromeo.png', fact: 'Founded in 1910 in Milan, Italy. The company was originally called A.L.F.A. (Anonima Lombarda Fabbrica Automobili).' },
    { name: 'BMW', logo: 'logos/bmw.png', fact: 'BMW originally manufactured aircraft engines during World War I. The blue and white logo represents a spinning propeller!' },
    { name: 'Cadillac', logo: 'logos/cadillac.png', fact: 'Named after Antoine de la Mothe Cadillac, the founder of Detroit. The company was founded in 1902.' },
    { name: 'Chevrolet', logo: 'logos/chevrolet.png', fact: 'Founded in 1911 by Louis Chevrolet and William C. Durant. The bowtie logo was inspired by wallpaper Durant saw in a French hotel!' },
    { name: 'Ferrari', logo: 'logos/ferrari.png', fact: 'The prancing horse logo comes from Italian World War I flying ace Francesco Baracca, who painted it on his plane.' },
    { name: 'Fiat', logo: 'logos/fiat.png', fact: 'Founded in 1899, Fiat stands for "Fabbrica Italiana Automobili Torino" (Italian Car Factory of Turin).' },
    { name: 'Honda', logo: 'logos/honda.png', fact: 'Founded in 1948 by Soichiro Honda. The company started by making motorcycles before entering the car market.' },
    { name: 'Hyundai', logo: 'logos/hyundai.png', fact: 'Founded in 1967 in South Korea. The name means "modern" in Korean, and the logo represents two people shaking hands.' },
    { name: 'Infiniti', logo: 'logos/infiniti.png', fact: 'Nissan\'s luxury brand launched in 1989. The logo represents Mount Fuji and a road leading to infinity.' },
    { name: 'Mercedes', logo: 'logos/mercedes.png', fact: 'Named after Mercedes Jellinek, daughter of Emil Jellinek who was a major investor in Daimler-Motoren-Gesellschaft.' },
    { name: 'Mini', logo: 'logos/mini.png', fact: 'The original Mini was designed in 1959 to be fuel-efficient during the Suez Crisis oil shortage.' },
    { name: 'Mitsubishi', logo: 'logos/mitsubushi.png', fact: 'The three-diamond logo represents the three-leaf crest of the Tosa clan, founders of the Mitsubishi company.' },
    { name: 'Nissan', logo: 'logos/nissan.png', fact: 'Founded in 1933, Nissan was originally called "Nihon Sangyo" (Japan Industries) before being renamed.' },
    { name: 'Porsche', logo: 'logos/porsche.png', fact: 'Founded by Ferdinand Porsche in 1931. The logo features the coat of arms of Stuttgart, where the company is based.' },
    { name: 'Smartcar', logo: 'logos/smartcar.png', fact: 'A joint venture between Mercedes-Benz and Swatch. The name stands for "Swatch Mercedes Art".' },
    { name: 'Subaru', logo: 'logos/subaru.png', fact: 'The name means "unite" in Japanese, and the logo represents the Pleiades star cluster (also called Subaru).' },
    { name: 'Tesla', logo: 'logos/tesla.png', fact: 'Named after Nikola Tesla, the inventor. The company was founded in 2003 by Martin Eberhard and Marc Tarpenning.' },
    { name: 'Toyota', logo: 'logos/toyota.png', fact: 'Originally called Toyoda (after founder Kiichiro Toyoda), but changed to Toyota because it sounds better and takes 8 brush strokes to write (lucky number in Japan).' },
    { name: 'Volkswagen', logo: 'logos/volkswagen.png', fact: 'Founded in 1937 by the German Labour Front. The name means "people\'s car" in German.' },
    { name: 'Buick', logo: 'logos/buick.png', fact: 'Founded in 1903 by David Dunbar Buick. It\'s the oldest active American car manufacturer.' },
    { name: 'Dodge', logo: 'logos/dodge.png', fact: 'Founded in 1900 by brothers John and Horace Dodge. They originally made bicycle parts before cars.' },
    { name: 'Ford', logo: 'logos/ford.png', fact: 'Founded by Henry Ford in 1903. Ford introduced the assembly line production method, revolutionizing manufacturing.' },
    { name: 'Jeep', logo: 'logos/jeep.png', fact: 'Originally designed for military use in World War II. The name "Jeep" comes from the military designation "GP" (General Purpose).' },
    { name: 'Land Rover', logo: 'logos/landrover.png', fact: 'First produced in 1948 as a British answer to the American Jeep. The company was originally part of Rover.' },
    { name: 'Lexus', logo: 'logos/lexus.png', fact: 'Toyota\'s luxury brand launched in 1989. The name was chosen because it sounds luxurious and is easy to pronounce in any language.' },
    { name: 'Maserati', logo: 'logos/maserati.png', fact: 'Founded in 1914 by the Maserati brothers. The trident logo comes from the statue of Neptune in Bologna\'s main square.' },
    { name: 'Mazda', logo: 'logos/mazda.png', fact: 'Named after Ahura Mazda, the Zoroastrian god of light, wisdom, and intelligence. Founded in 1920.' },
    { name: 'McLaren', logo: 'logos/mclaren.png', fact: 'Founded by Bruce McLaren in 1963. The company started in Formula 1 racing before making road cars.' },
    { name: 'Ram', logo: 'logos/ram.png', fact: 'Originally Dodge trucks, Ram became its own brand in 2010. The ram\'s head logo represents strength and durability.' },
    { name: 'Renault', logo: 'logos/renault.png', fact: 'Founded in 1899 by Louis Renault. The diamond logo was inspired by a diamond-shaped radiator grille.' },
    { name: 'Rolls Royce', logo: 'logos/rollsroyce.png', fact: 'Founded in 1904 by Charles Rolls and Henry Royce. The Spirit of Ecstasy hood ornament was designed in 1911.' },
    { name: 'SEAT', logo: 'logos/seat.png', fact: 'Founded in 1950, SEAT stands for "Sociedad Española de Automóviles de Turismo" (Spanish Society of Touring Cars).' },
    { name: 'Volvo', logo: 'logos/volvo.png', fact: 'Founded in 1927 in Sweden. The name means "I roll" in Latin, and the logo represents the ancient symbol for iron.' }
];

// Game State
let gameState = {
    currentQuestion: 0,
    score: 0,
    streak: 0,
    difficulty: 'easy',
    totalQuestions: 10,
    usedLogos: [],
    timeLeft: 30,
    timer: null,
    powerUps: {
        hints: 3,
        timeBoosts: 2,
        multipliers: 1
    },
    achievements: [],
    gameMode: 'normal', // 'normal' or 'timed'
    multiplier: 1,
    isGameActive: false
};

// Audio Elements
const audioElements = {
    background: document.getElementById('background-music'),
    correct: document.getElementById('correct-sound'),
    incorrect: document.getElementById('incorrect-sound'),
    powerup: document.getElementById('powerup-sound'),
    achievement: document.getElementById('achievement-sound')
};

// Audio Control
let isMuted = true;
const audioButton = document.getElementById('audio-control');

function toggleAudio() {
    if (isMuted) {
        audioElements.background.play().catch(error => {
            console.log("Audio playback failed:", error);
        });
        audioButton.setAttribute('data-muted', 'false');
    } else {
        audioElements.background.pause();
        audioButton.setAttribute('data-muted', 'true');
    }
    isMuted = !isMuted;
}

// Initialize audio button state
audioButton.setAttribute('data-muted', 'true');
audioButton.addEventListener('click', toggleAudio);

// Difficulty System
function setDifficulty(difficulty) {
    gameState.difficulty = difficulty;
    document.querySelectorAll('.difficulty-button').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-difficulty="${difficulty}"]`).classList.add('active');
    
    // Adjust game parameters based on difficulty
    switch(difficulty) {
        case 'easy':
            gameState.totalQuestions = 8;
            gameState.timeLeft = 45;
            break;
        case 'medium':
            gameState.totalQuestions = 10;
            gameState.timeLeft = 30;
            break;
        case 'hard':
            gameState.totalQuestions = 15;
            gameState.timeLeft = 20;
            break;
    }
}

// Achievement System
const achievements = [
    { id: 'first_correct', name: 'First Success', description: 'Get your first correct answer!', icon: '🎯', unlocked: false },
    { id: 'streak_5', name: 'Hot Streak', description: 'Get 5 correct answers in a row!', icon: '🔥', unlocked: false },
    { id: 'streak_10', name: 'On Fire', description: 'Get 10 correct answers in a row!', icon: '🚀', unlocked: false },
    { id: 'perfect_game', name: 'Perfectionist', description: 'Complete a game with 100% accuracy!', icon: '💎', unlocked: false },
    { id: 'speed_demon', name: 'Speed Demon', description: 'Answer 5 questions in under 10 seconds each!', icon: '⚡', unlocked: false },
    { id: 'power_user', name: 'Power User', description: 'Use all power-ups in a single game!', icon: '⭐', unlocked: false },
    { id: 'car_expert', name: 'Car Expert', description: 'Identify 50 different car brands!', icon: '🏆', unlocked: false }
];

function checkAchievements() {
    achievements.forEach(achievement => {
        if (achievement.unlocked) return;
        
        let shouldUnlock = false;
        
        switch(achievement.id) {
            case 'first_correct':
                shouldUnlock = gameState.score > 0;
                break;
            case 'streak_5':
                shouldUnlock = gameState.streak >= 5;
                break;
            case 'streak_10':
                shouldUnlock = gameState.streak >= 10;
                break;
            case 'perfect_game':
                shouldUnlock = gameState.currentQuestion === gameState.totalQuestions && 
                              gameState.score === gameState.totalQuestions * 10 * gameState.multiplier;
                break;
            case 'speed_demon':
                // This would need timing tracking - simplified for now
                shouldUnlock = gameState.streak >= 5;
                break;
            case 'power_user':
                shouldUnlock = gameState.powerUps.hints === 0 && 
                              gameState.powerUps.timeBoosts === 0 && 
                              gameState.powerUps.multipliers === 0;
                break;
            case 'car_expert':
                shouldUnlock = gameState.usedLogos.length >= 50;
                break;
        }
        
        if (shouldUnlock) {
            unlockAchievement(achievement);
        }
    });
}

function unlockAchievement(achievement) {
    achievement.unlocked = true;
    gameState.achievements.push(achievement);
    showAchievementNotification(achievement);
    playSound('achievement');
}

function showAchievementNotification(achievement) {
    const notification = document.createElement('div');
    notification.className = 'achievement-notification';
    notification.innerHTML = `
        <div>${achievement.icon}</div>
        <div><strong>${achievement.name}</strong></div>
        <div>${achievement.description}</div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 4000);
}

// Sound System
function playSound(soundType) {
    if (isMuted) return;
    
    const audio = audioElements[soundType];
    if (audio) {
        audio.currentTime = 0;
        audio.play().catch(error => {
            console.log(`Audio playback failed for ${soundType}:`, error);
        });
    }
}

// Particle Effects
function createParticles(x, y, color = '#FFD700') {
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.background = color;
        particle.style.animationDelay = (i * 0.1) + 's';
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

// Timer System
function startTimer() {
    if (gameState.gameMode !== 'timed') return;
    
    gameState.timer = setInterval(() => {
        gameState.timeLeft--;
        updateTimerDisplay();
        
        if (gameState.timeLeft <= 5) {
            document.getElementById('timer-text').parentElement.classList.add('warning');
        }
        
        if (gameState.timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const timerElement = document.getElementById('timer-text');
    if (timerElement) {
        timerElement.textContent = gameState.timeLeft;
    }
}

function addTime(seconds) {
    gameState.timeLeft += seconds;
    updateTimerDisplay();
    playSound('powerup');
}

// Power-up System
function usePowerUp(type) {
    if (!gameState.isGameActive) return;
    
    switch(type) {
        case 'hint':
            if (gameState.powerUps.hints > 0) {
                gameState.powerUps.hints--;
                showHint();
                playSound('powerup');
            }
            break;
        case 'time':
            if (gameState.powerUps.timeBoosts > 0) {
                gameState.powerUps.timeBoosts--;
                addTime(15);
            }
            break;
        case 'multiplier':
            if (gameState.powerUps.multipliers > 0) {
                gameState.powerUps.multipliers--;
                gameState.multiplier = 2;
                playSound('powerup');
                showMultiplierEffect();
            }
            break;
    }
    updatePowerUpButtons();
}

function showHint() {
    const options = document.querySelectorAll('.option-button');
    const correctButton = Array.from(options).find(btn => 
        btn.textContent === getCurrentCorrectAnswer()
    );
    
    if (correctButton) {
        correctButton.style.background = 'linear-gradient(45deg, #FFD700, #FFA500)';
        correctButton.style.animation = 'glow 1s ease-in-out infinite';
    }
}

function showMultiplierEffect() {
    const scoreDisplay = document.getElementById('score-display');
    scoreDisplay.style.animation = 'glow 1s ease-in-out infinite';
    
    setTimeout(() => {
        scoreDisplay.style.animation = 'pulse 1s infinite';
    }, 3000);
}

function updatePowerUpButtons() {
    document.getElementById('hint-powerup').disabled = gameState.powerUps.hints === 0;
    document.getElementById('time-powerup').disabled = gameState.powerUps.timeBoosts === 0;
    document.getElementById('multiplier-powerup').disabled = gameState.powerUps.multipliers === 0;
}

// Game Functions
function startGame() {
    gameState = {
        currentQuestion: 0,
        score: 0,
        streak: 0,
        difficulty: gameState.difficulty,
        totalQuestions: gameState.totalQuestions,
        usedLogos: [],
        timeLeft: gameState.timeLeft,
        timer: null,
        powerUps: {
            hints: 3,
            timeBoosts: 2,
            multipliers: 1
        },
        achievements: [...gameState.achievements],
        gameMode: gameState.gameMode,
        multiplier: 1,
        isGameActive: true
    };
    
    document.getElementById('start-screen').style.display = 'none';
    document.getElementById('game-screen').style.display = 'flex';
    document.getElementById('end-screen').style.display = 'none';
    
    updateScoreDisplay();
    updateStreakDisplay();
    updatePowerUpButtons();
    loadQuestion();
    updateProgressBar();
    
    if (gameState.gameMode === 'timed') {
        startTimer();
    }
}

function loadQuestion() {
    if (gameState.currentQuestion >= gameState.totalQuestions) {
        endGame();
        return;
    }

    // Select a random brand that hasn't been used yet
    let selectedBrand;
    do {
        selectedBrand = carBrands[Math.floor(Math.random() * carBrands.length)];
    } while (gameState.usedLogos.includes(selectedBrand.logo));

    gameState.usedLogos.push(selectedBrand.logo);

    // Get incorrect options based on difficulty
    const numOptions = gameState.difficulty === 'easy' ? 2 : 3;
    const options = [];
    const shuffledBrands = shuffleArray([...carBrands]);
    
    for (let brand of shuffledBrands) {
        if (brand.logo !== selectedBrand.logo && options.length < numOptions - 1) {
            options.push(brand);
        }
    }
    
    // Add the correct answer
    options.push(selectedBrand);
    
    // Shuffle the options array
    const shuffledOptions = shuffleArray(options);

    document.getElementById('car-logo').src = selectedBrand.logo;
    document.getElementById('car-logo').style.animation = 'bounceIn 0.5s ease-out';

    document.querySelectorAll('#options .option-button').forEach((button, index) => {
        if (index < shuffledOptions.length) {
            button.textContent = shuffledOptions[index].name;
            button.onclick = () => checkAnswer(shuffledOptions[index].logo === selectedBrand.logo);
            button.style.background = 'linear-gradient(45deg, #2196F3, #03A9F4)';
            button.style.animation = 'none';
        } else {
            button.style.display = 'none';
        }
    });

    updateProgressBar();
}

function checkAnswer(isCorrect) {
    if (!gameState.isGameActive) return;
    
    const clickedButton = event.target;
    
    if (isCorrect) {
        const baseScore = 10;
        const streakBonus = Math.floor(gameState.streak / 3) * 5;
        const difficultyMultiplier = gameState.difficulty === 'hard' ? 1.5 : 
                                   gameState.difficulty === 'medium' ? 1.2 : 1;
        
        gameState.score += Math.floor((baseScore + streakBonus) * gameState.multiplier * difficultyMultiplier);
        gameState.streak++;
        
        clickedButton.classList.add('correct-answer');
        showFeedback('CORRECT!', true);
        playSound('correct');
        createParticles(clickedButton.offsetLeft + clickedButton.offsetWidth/2, 
                       clickedButton.offsetTop + clickedButton.offsetHeight/2, '#00c853');
        
        // Show car fact
        setTimeout(() => {
            showCarFact();
        }, 1000);
        
    } else {
        gameState.streak = 0;
        clickedButton.classList.add('incorrect-answer');
        showFeedback('INCORRECT', false);
        playSound('incorrect');
        createParticles(clickedButton.offsetLeft + clickedButton.offsetWidth/2, 
                       clickedButton.offsetTop + clickedButton.offsetHeight/2, '#ff1744');
    }

    gameState.currentQuestion++;
    updateScoreDisplay();
    updateStreakDisplay();
    updateProgressBar();
    checkAchievements();

    setTimeout(() => {
        loadQuestion();
    }, 2000);
}

function showCarFact() {
    const currentBrand = carBrands.find(brand => 
        gameState.usedLogos[gameState.usedLogos.length - 1] === brand.logo
    );
    
    if (currentBrand && currentBrand.fact) {
        const factElement = document.createElement('div');
        factElement.className = 'car-fact';
        factElement.textContent = currentBrand.fact;
        
        document.body.appendChild(factElement);
        
        setTimeout(() => {
            factElement.remove();
        }, 4000);
    }
}

function getCurrentCorrectAnswer() {
    const currentBrand = carBrands.find(brand => 
        gameState.usedLogos[gameState.usedLogos.length - 1] === brand.logo
    );
    return currentBrand ? currentBrand.name : '';
}

function showFeedback(message, isCorrect) {
    const feedbackElement = document.getElementById('feedback');
    feedbackElement.textContent = message;
    feedbackElement.className = isCorrect ? 'flash-green' : 'flash-red';
    feedbackElement.style.display = 'block';
    
    setTimeout(() => {
        feedbackElement.style.display = 'none';
    }, 1500);
}

function endGame() {
    gameState.isGameActive = false;
    
    if (gameState.timer) {
        clearInterval(gameState.timer);
    }
    
    document.getElementById('game-screen').style.display = 'none';
    document.getElementById('end-screen').style.display = 'block';
    document.getElementById('final-score').textContent = `Your final score is ${gameState.score}`;

    // Update stats display
    updateStatsDisplay();

    const congratsMessage = document.getElementById('congrats-message');
    const scoreThreshold = gameState.difficulty === 'easy' ? 60 : 
                          gameState.difficulty === 'medium' ? 70 : 80;
    
    if (gameState.score > scoreThreshold) {
        congratsMessage.style.display = 'flex';
        createConfetti();
    } else {
        congratsMessage.style.display = 'none';
    }
}

function updateStatsDisplay() {
    const accuracy = gameState.currentQuestion > 0 ? 
        Math.round((gameState.score / (gameState.currentQuestion * 10)) * 100) : 0;
    
    document.getElementById('final-score-stat').textContent = gameState.score;
    document.getElementById('best-streak-stat').textContent = gameState.streak;
    document.getElementById('accuracy-stat').textContent = accuracy + '%';
    document.getElementById('difficulty-stat').textContent = 
        gameState.difficulty.charAt(0).toUpperCase() + gameState.difficulty.slice(1);
}

function createConfetti() {
    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDelay = Math.random() * 3 + 's';
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}

function updateProgressBar() {
    const progress = (gameState.currentQuestion / gameState.totalQuestions) * 100;
    document.getElementById('progress-bar').innerHTML = `<div style="width: ${progress}%"></div>`;
}

function updateScoreDisplay() {
    document.getElementById('score-display').textContent = `Score: ${gameState.score}`;
}

function updateStreakDisplay() {
    const streakElement = document.querySelector('.streak-indicator');
    const streakCount = document.getElementById('streak-count');
    
    if (gameState.streak > 0) {
        streakElement.style.display = 'block';
        streakCount.textContent = gameState.streak;
    } else {
        streakElement.style.display = 'none';
    }
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Event Listeners
document.getElementById('start-button').addEventListener('click', () => {
    startGame();
    if (!isMuted) {
        audioElements.background.play().catch(error => {
            console.log("Audio playback failed:", error);
        });
    }
});

// Difficulty buttons
document.querySelectorAll('.difficulty-button').forEach(button => {
    button.addEventListener('click', () => {
        setDifficulty(button.dataset.difficulty);
    });
});

// Power-up buttons
document.getElementById('hint-powerup').addEventListener('click', () => usePowerUp('hint'));
document.getElementById('time-powerup').addEventListener('click', () => usePowerUp('time'));
document.getElementById('multiplier-powerup').addEventListener('click', () => usePowerUp('multiplier'));

// Game mode functionality
function setGameMode(mode) {
    gameState.gameMode = mode;
    document.querySelectorAll('.mode-button').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-mode="${mode}"]`).classList.add('active');
    
    // Show/hide timer based on mode
    const timerDisplay = document.querySelector('.timer-display');
    if (mode === 'timed') {
        timerDisplay.style.display = 'block';
    } else {
        timerDisplay.style.display = 'none';
    }
}

// Mode buttons
document.querySelectorAll('.mode-button').forEach(button => {
    button.addEventListener('click', () => {
        setGameMode(button.dataset.mode);
    });
});

// Initialize game
setDifficulty('easy');
setGameMode('normal');