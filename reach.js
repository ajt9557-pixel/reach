document.addEventListener('DOMContentLoaded', () => {
    const nameCard = document.getElementById('nameCard');
    const birthdayCard = document.getElementById('birthdayCard');
    const nameInput = document.getElementById('nameInput');
    const enterBtn = document.getElementById('enterBtn');
    const greetingText = document.getElementById('greetingText');
    
    const candleSection = document.getElementById('candleSection');
    const candleFlame = document.getElementById('candleFlame');
    const birthdayMessage = document.getElementById('birthdayMessage');
    const scratchSection = document.getElementById('scratchSection');
    const footerHint = document.getElementById('footerHint');
    
    const canvas = document.getElementById('scratchCanvas');
    const ctx = canvas.getContext('2d');

    // Music elements
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    let isPlaying = false;

    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicToggle.textContent = '🔇';
        } else {
            bgMusic.play();
            musicToggle.textContent = '🔊';
        }
        isPlaying = !isPlaying;
    });

    // Step 1: Entering Name Execution
    enterBtn.addEventListener('click', () => {
        const username = nameInput.value.trim();
        if (username === "") {
            alert("Sulat mo muna pangalan mo dali!");
            return;
        }
        
        nameCard.classList.add('hidden');
        birthdayCard.classList.remove('hidden');
        greetingText.textContent = `Happy Birthday, ${username}! ✨`;
        startFallingFlowers();

        // Start music once the user has entered the card (counts as a user gesture)
        bgMusic.play().then(() => {
            isPlaying = true;
            musicToggle.textContent = '🔊';
        }).catch(() => {
            // Autoplay blocked, user can press the button manually
        });
    });

    // Step 2: Blowing out the candle
    candleSection.addEventListener('click', () => {
        candleFlame.style.display = 'none';
        footerHint.textContent = "Hala nag wish siya oh!";
        
        setTimeout(() => {
            candleSection.classList.add('hidden');
            birthdayMessage.classList.remove('hidden-message');
            scratchSection.classList.remove('hidden');
            initScratchCard();
        }, 1000);
    });

    // Step 3: Scratch card setup
    function initScratchCard() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        ctx.fillStyle = '#e8dec9';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.font = '14px Inter';
        ctx.fillStyle = '#8c857b';
        ctx.textAlign = 'center';
        ctx.fillText('Kamutin mo rito dalii 🌸', canvas.width / 2, canvas.height / 2 + 5);

        let isDrawing = false;

        function scratch(e) {
            if (!isDrawing) return;
            
            const rect = canvas.getBoundingClientRect();
            const clientX = e.touches ? e.touches.clientX : e.clientX;
            const clientY = e.touches ? e.touches.clientY : e.clientY;
            
            const x = clientX - rect.left;
            const y = clientY - rect.top;

            ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath();
            ctx.arc(x, y, 20, 0, Math.PI * 2);
            ctx.fill();
        }

        canvas.addEventListener('mousedown', () => isDrawing = true);
        canvas.addEventListener('mouseup', () => isDrawing = false);
        canvas.addEventListener('mouseleave', () => isDrawing = false);
        canvas.addEventListener('mousemove', scratch);

        canvas.addEventListener('touchstart', (e) => { isDrawing = true; scratch(e); });
        canvas.addEventListener('touchend', () => isDrawing = false);
        canvas.addEventListener('touchmove', (e) => { e.preventDefault(); scratch(e); }, { passive: false });
    }

    // Step 4: Flower petal generation animation
    function startFallingFlowers() {
        const container = document.getElementById('flower-container');
        const maxPetals = 25;

        for (let i = 0; i < maxPetals; i++) {
            createPetal(container);
        }
    }

    function createPetal(container) {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        const size = Math.random() * 12 + 8; 
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.left = `${Math.random() * 100}vw`;
        
        const duration = Math.random() * 4 + 4;
        petal.style.animationDuration = `${duration}s`;
        
        const delay = Math.random() * 5;
        petal.style.animationDelay = `-${delay}s`;

        container.appendChild(petal);

        petal.addEventListener('animationiteration', () => {
            petal.style.left = `${Math.random() * 100}vw`;
        });
    }
});