// Animação de corações flutuantes - OTIMIZADA
function createFloatingHearts() {
    setInterval(() => {
        const heartsContainer = document.querySelector('.hearts-background');
        const heartCount = heartsContainer.children.length;
        
        // Limitar número de corações na tela
        if (heartCount > 15) return;
        
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'absolute';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = '100%';
        heart.style.fontSize = (Math.random() * 15 + 10) + 'px';
        heart.style.opacity = Math.random() * 0.4 + 0.2;
        heart.style.animation = `floatUp ${Math.random() * 2 + 4}s linear`;
        heart.style.pointerEvents = 'none';
        heartsContainer.appendChild(heart);
        
        setTimeout(() => heart.remove(), 6000);
    }, 1000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        to {
            transform: translateY(-100vh);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// LOADING SCREEN COM CONFETES
class Confetti {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.colors = ['#a855f7', '#7c3aed', '#f472b6', '#ec4899', '#fbbf24'];
        
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticle() {
        return {
            x: Math.random() * this.canvas.width,
            y: -10,
            size: Math.random() * 8 + 4,
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 2 - 1,
            color: this.colors[Math.floor(Math.random() * this.colors.length)],
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5
        };
    }
    
    update() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Adicionar novos confetes
        if (this.particles.length < 150 && Math.random() < 0.3) {
            this.particles.push(this.createParticle());
        }
        
        // Atualizar e desenhar confetes
        this.particles = this.particles.filter(p => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotationSpeed;
            
            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate(p.rotation * Math.PI / 180);
            this.ctx.fillStyle = p.color;
            this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            this.ctx.restore();
            
            return p.y < this.canvas.height;
        });
        
        requestAnimationFrame(() => this.update());
    }
    
    start() {
        this.update();
    }
}

// Inicializar loading screen
window.addEventListener('DOMContentLoaded', () => {
    const loadingScreen = document.getElementById('loading-screen');
    const confettiCanvas = document.getElementById('confetti-canvas');
    const confetti = new Confetti(confettiCanvas);
    
    // Iniciar confetes após 2 segundos (quando as imagens se juntam)
    setTimeout(() => {
        confetti.start();
    }, 2000);
    
    // Simular carregamento (4 segundos - tempo para animação completa)
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        
        // Iniciar animações do site
        createFloatingHearts();
    }, 4500);
});

createFloatingHearts();

// Controle de modais
function openGame(gameType) {
    document.getElementById(gameType + '-modal').style.display = 'block';
    
    if (gameType === 'hearts') initHeartsGame();
    if (gameType === 'memory') initMemoryGame();
    if (gameType === 'quiz') initQuiz();
    if (gameType === 'messages') initMessages();
    if (gameType === 'gallery') initGallery();
    if (gameType === 'puzzle') initPuzzle();
    if (gameType === 'spin') initSpin();
    if (gameType === 'slideshow') initSlideshow();
    if (gameType === 'guess') initGuessGame();
    if (gameType === 'height') initHeightGame();
    if (gameType === 'catch') initDrawGame();
}

function closeGame(gameType) {
    document.getElementById(gameType + '-modal').style.display = 'none';
}

// Fechar modal ao clicar fora
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// JOGO DOS CORAÇÕES
let heartsScore = 0;
let heartsTimer = 30;
let heartsInterval = null;
let heartsSpawnInterval = null;
let gameActive = false;

const heartEmojis = ['💜', '💕', '💖', '💗', '💝', '💘', '💞', '❤️'];

function initHeartsGame() {
    heartsScore = 0;
    heartsTimer = 30;
    gameActive = true;
    
    document.getElementById('score').textContent = heartsScore;
    document.getElementById('timer').textContent = heartsTimer;
    
    const gameArea = document.getElementById('hearts-game');
    gameArea.innerHTML = '';
    
    // Timer
    clearInterval(heartsInterval);
    heartsInterval = setInterval(() => {
        heartsTimer--;
        document.getElementById('timer').textContent = heartsTimer;
        
        if (heartsTimer <= 0) {
            endHeartsGame();
        }
    }, 1000);
    
    // Spawn corações
    clearInterval(heartsSpawnInterval);
    heartsSpawnInterval = setInterval(() => {
        if (gameActive) spawnHeart();
    }, 800);
}

function spawnHeart() {
    const gameArea = document.getElementById('hearts-game');
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    
    // Posição aleatória
    heart.style.left = Math.random() * (gameArea.offsetWidth - 60) + 'px';
    heart.style.top = Math.random() * (gameArea.offsetHeight - 60) + 'px';
    
    heart.onclick = function() {
        if (!this.classList.contains('clicked')) {
            this.classList.add('clicked');
            heartsScore++;
            document.getElementById('score').textContent = heartsScore;
            setTimeout(() => this.remove(), 300);
        }
    };
    
    gameArea.appendChild(heart);
    
    // Remove coração após 3 segundos se não clicado
    setTimeout(() => {
        if (heart.parentNode) heart.remove();
    }, 3000);
}

function endHeartsGame() {
    gameActive = false;
    clearInterval(heartsInterval);
    clearInterval(heartsSpawnInterval);
    
    setTimeout(() => {
        alert(`Fim de jogo, meu ammr! 💜\nVocê fez ${heartsScore} pontos!`);
    }, 100);
}

function restartHearts() {
    initHeartsGame();
}

// JOGO DA MEMÓRIA
let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;

const memoryEmojis = ['💕', '💖', '💗', '💝', '💘', '💞', '❤️', '💓'];

function initMemoryGame() {
    const gameContainer = document.getElementById('memory-game');
    gameContainer.innerHTML = '';
    memoryCards = [...memoryEmojis, ...memoryEmojis].sort(() => Math.random() - 0.5);
    flippedCards = [];
    matchedPairs = 0;
    
    memoryCards.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.emoji = emoji;
        card.dataset.index = index;
        card.addEventListener('click', flipCard);
        gameContainer.appendChild(card);
    });
}

function flipCard() {
    if (flippedCards.length >= 2 || this.classList.contains('flipped') || this.classList.contains('matched')) return;
    
    this.classList.add('flipped');
    this.textContent = this.dataset.emoji;
    flippedCards.push(this);
    
    if (flippedCards.length === 2) {
        setTimeout(checkMatch, 800);
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    
    if (card1.dataset.emoji === card2.dataset.emoji) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        
        if (matchedPairs === memoryEmojis.length) {
            setTimeout(() => alert('Parabéns, meu ammr! Você encontrou todos os pares! 💕'), 300);
        }
    } else {
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
        card1.textContent = '';
        card2.textContent = '';
    }
    
    flippedCards = [];
}

function restartMemory() {
    initMemoryGame();
}

// QUIZ DO AMOR
const quizQuestions = [
    {
        question: "O que eu mais amo em você?",
        options: ["Seu sorriso", "Seu jeito carinhoso", "Tudo em você", "Seu abraço"],
        correct: 2,
        message: "Exatamente! Eu amo TUDO em você, meu ammr! 💕"
    },
    {
        question: "Qual é o nosso momento favorito juntos?",
        options: ["Todos os momentos", "Quando conversamos", "Quando rimos juntos", "Quando nos abraçamos"],
        correct: 0,
        message: "Sim! Cada momento com você é especial! ❤️"
    },
    {
        question: "Como você me faz sentir?",
        options: ["Feliz", "Amado(a)", "Completo(a)", "Todas as anteriores"],
        correct: 3,
        message: "Você me faz sentir tudo isso e muito mais, meu ammr! 💖"
    },
    {
        question: "O que eu mais admiro em você?",
        options: ["Sua força", "Sua inteligência", "Seu coração", "Tudo isso"],
        correct: 3,
        message: "Você é incrível em todos os sentidos, meu ammr! 💜"
    },
    {
        question: "Qual é a melhor parte do meu dia?",
        options: ["Acordar pensando em você", "Conversar com você", "Ver seu sorriso", "Todas as anteriores"],
        correct: 3,
        message: "Você ilumina cada parte do meu dia! ✨"
    },
    {
        question: "O que eu quero para o nosso futuro?",
        options: ["Muitas aventuras juntos", "Muito amor e carinho", "Crescer ao seu lado", "Tudo isso e mais"],
        correct: 3,
        message: "Quero viver tudo isso e muito mais com você, meu ammr! 🌟"
    },
    {
        question: "Por que você é especial para mim?",
        options: ["Você me entende", "Você me faz rir", "Você é única", "Tudo isso"],
        correct: 3,
        message: "Você é única e especial de todas as formas! 💝"
    },
    {
        question: "O que eu mais gosto de fazer com você?",
        options: ["Conversar sobre tudo", "Rir juntos", "Simplesmente estar junto", "Todas as opções"],
        correct: 3,
        message: "Qualquer coisa ao seu lado é perfeito, meu ammr! 💕"
    },
    {
        question: "Como eu me sinto quando estou com você?",
        options: ["Em casa", "Completo(a)", "Feliz", "Tudo isso"],
        correct: 3,
        message: "Você é meu lar e minha felicidade! 🏡💜"
    },
    {
        question: "O que você representa para mim?",
        options: ["Meu amor", "Minha melhor amiga", "Meu tudo", "Todas as anteriores"],
        correct: 3,
        message: "Ana, você é literalmente tudo para mim! 💖✨"
    }
];

let currentQuestion = 0;

function initQuiz() {
    currentQuestion = 0;
    showQuestion();
}

function showQuestion() {
    const container = document.getElementById('quiz-container');
    
    if (currentQuestion >= quizQuestions.length) {
        container.innerHTML = `
            <div class="quiz-result">
                <h3>Quiz completo! 🎉</h3>
                <p>Você conhece meu coração, meu ammr! 💕</p>
                <button class="btn-restart" onclick="initQuiz()">Jogar novamente</button>
            </div>
        `;
        return;
    }
    
    const q = quizQuestions[currentQuestion];
    container.innerHTML = `
        <div class="quiz-question">
            <h3>${q.question}</h3>
            <div class="quiz-options">
                ${q.options.map((opt, i) => `
                    <div class="quiz-option" onclick="selectAnswer(${i})">${opt}</div>
                `).join('')}
            </div>
        </div>
    `;
}

function selectAnswer(index) {
    const q = quizQuestions[currentQuestion];
    const options = document.querySelectorAll('.quiz-option');
    
    options[q.correct].classList.add('correct');
    
    setTimeout(() => {
        alert(q.message);
        currentQuestion++;
        showQuestion();
    }, 1000);
}

// MENSAGENS SECRETAS
const loveMessages = [
    "Você é a razão do meu sorriso todos os dias 💕",
    "Meu ammr, você ilumina minha vida ✨",
    "Cada momento com você é um presente 🎁",
    "Você é meu lugar favorito no mundo 🌍",
    "Meu coração bate mais forte quando penso em você 💓",
    "Você é meu sonho que se tornou realidade 💭",
    "Ana, você é simplesmente perfeita para mim 💖",
    "Obrigado por existir e fazer parte da minha vida 🙏",
    "Com você, cada dia é uma nova aventura cheia de amor 🌟"
];

function initMessages() {
    const container = document.getElementById('messages-container');
    container.innerHTML = '';
    
    loveMessages.forEach((message, index) => {
        const envelope = document.createElement('div');
        envelope.className = 'message-envelope';
        envelope.innerHTML = '💌';
        envelope.style.animationDelay = `${index * 0.1}s`;
        
        // Adicionar animação de embaralhamento
        envelope.classList.add('shuffle-in');
        
        envelope.onclick = function() {
            if (!this.classList.contains('opened')) {
                this.classList.add('opened');
                this.innerHTML = message;
            }
        };
        container.appendChild(envelope);
    });
}

// BISCOITO DA SORTE
const fortuneMessages = [
    "Hoje é um ótimo dia para dizer: eu te amo, meu ammr! 💕",
    "Você é a pessoa mais especial do mundo para mim ✨",
    "Nosso amor é mágico e eterno 🌟",
    "Cada dia ao seu lado é uma aventura maravilhosa 🎈",
    "Você faz meu mundo ser mais colorido 🌈",
    "Meu ammr Ana, você é meu tudo 💖",
    "Juntos somos imbatíveis! 💪❤️",
    "Você é a melhor coisa que já me aconteceu 🎁"
];

function openFortune() {
    const messageDiv = document.getElementById('fortune-message');
    const randomMessage = fortuneMessages[Math.floor(Math.random() * fortuneMessages.length)];
    messageDiv.textContent = randomMessage;
    messageDiv.style.animation = 'fadeInUp 0.5s ease';
}


// GALERIA DE FOTOS
const photos = ['foto1.jpeg', 'foto2.jpeg', 'foto3.jpeg', 'foto4.jpg', 'foto5.jpg', 'foto6.jpg', 'foto7.jpg', 'foto8.jpg'];
const photoCaptions = [
    'Momento especial com meu ammr 💜',
    'Memórias que guardo no coração 💕',
    'Você faz minha vida mais bonita ✨',
    'Cada momento ao seu lado é perfeito 🌟',
    'Meu amor, minha vida, meu tudo 💖',
    'Você é minha felicidade 😊',
    'Juntos para sempre, meu ammr 💝',
    'Duas vezes mais linda 💜✨'
];
let currentPhotoIndex = 0;

function initGallery() {
    // Galeria já está pronta no HTML
}

function expandPhoto(index) {
    currentPhotoIndex = index;
    const modal = document.getElementById('photo-expanded-modal');
    const img = document.getElementById('expanded-photo');
    const caption = document.getElementById('photo-caption');
    
    img.src = photos[index];
    caption.textContent = photoCaptions[index];
    modal.style.display = 'block';
}

function closeExpandedPhoto() {
    document.getElementById('photo-expanded-modal').style.display = 'none';
}

function navigatePhoto(direction) {
    currentPhotoIndex += direction;
    
    if (currentPhotoIndex < 0) {
        currentPhotoIndex = photos.length - 1;
    } else if (currentPhotoIndex >= photos.length) {
        currentPhotoIndex = 0;
    }
    
    const img = document.getElementById('expanded-photo');
    const caption = document.getElementById('photo-caption');
    
    img.style.opacity = '0';
    setTimeout(() => {
        img.src = photos[currentPhotoIndex];
        caption.textContent = photoCaptions[currentPhotoIndex];
        img.style.opacity = '1';
    }, 200);
}

// Adicionar transição suave para a imagem
document.addEventListener('DOMContentLoaded', function() {
    const expandedPhoto = document.getElementById('expanded-photo');
    if (expandedPhoto) {
        expandedPhoto.style.transition = 'opacity 0.3s ease';
    }
});


// QUEBRA-CABEÇA DO AMOR
const puzzleImages = ['foto1.jpeg', 'foto2.jpeg', 'foto3.jpeg', 'foto4.jpg', 'foto5.jpg', 'foto6.jpg', 'foto7.jpg', 'foto8.jpg'];
let currentPuzzleImage = '';
let draggedPiece = null;

function initPuzzle() {
    // Escolher imagem aleatória
    currentPuzzleImage = puzzleImages[Math.floor(Math.random() * puzzleImages.length)];
    
    const board = document.getElementById('puzzle-board');
    const container = document.getElementById('puzzle-pieces-container');
    
    board.innerHTML = '';
    container.innerHTML = '';
    
    // Criar 9 slots no tabuleiro (3x3)
    for (let i = 0; i < 9; i++) {
        const slot = document.createElement('div');
        slot.className = 'puzzle-slot';
        slot.dataset.position = i;
        
        slot.addEventListener('dragover', (e) => {
            e.preventDefault();
            slot.classList.add('drag-over');
        });
        
        slot.addEventListener('dragleave', () => {
            slot.classList.remove('drag-over');
        });
        
        slot.addEventListener('drop', (e) => {
            e.preventDefault();
            slot.classList.remove('drag-over');
            
            if (draggedPiece && slot.children.length === 0) {
                const piece = draggedPiece.cloneNode(true);
                piece.draggable = false;
                piece.classList.add('placed');
                slot.appendChild(piece);
                draggedPiece.remove();
                
                checkPuzzleComplete();
            }
        });
        
        board.appendChild(slot);
    }
    
    // Criar peças embaralhadas
    const positions = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    const shuffled = positions.sort(() => Math.random() - 0.5);
    
    shuffled.forEach((pos) => {
        const piece = document.createElement('div');
        piece.className = 'puzzle-piece-img';
        piece.draggable = true;
        piece.dataset.correctPosition = pos;
        
        // Calcular posição da imagem de fundo
        const row = Math.floor(pos / 3);
        const col = pos % 3;
        piece.style.backgroundImage = `url('${currentPuzzleImage}')`;
        piece.style.backgroundPosition = `-${col * 120}px -${row * 120}px`;
        
        piece.addEventListener('dragstart', (e) => {
            draggedPiece = e.target;
            setTimeout(() => e.target.style.opacity = '0.5', 0);
        });
        
        piece.addEventListener('dragend', (e) => {
            e.target.style.opacity = '1';
        });
        
        container.appendChild(piece);
    });
}

function checkPuzzleComplete() {
    const board = document.getElementById('puzzle-board');
    const slots = board.querySelectorAll('.puzzle-slot');
    
    let allFilled = true;
    let allCorrect = true;
    
    slots.forEach((slot, index) => {
        const piece = slot.querySelector('.puzzle-piece-img');
        if (!piece) {
            allFilled = false;
        } else if (parseInt(piece.dataset.correctPosition) !== index) {
            allCorrect = false;
        }
    });
    
    if (allFilled && allCorrect) {
        board.classList.add('puzzle-complete');
        setTimeout(() => {
            alert('Parabéns, meu ammr! Você montou a foto! 💕🧩');
            board.classList.remove('puzzle-complete');
        }, 1000);
    }
}

function restartPuzzle() {
    initPuzzle();
}

// RODA DO AMOR
const wheelPrizes = [
    "Você é incrível! 💜",
    "Te amo muito! 💕",
    "Você é perfeita! ✨",
    "Meu amor eterno! 💖",
    "Você é especial! 🌟",
    "Minha vida! 💓",
    "Meu tudo! 💝",
    "Você é única! 🎀",
    "Hoje você pode escolher o que a gente vai fazer 🎯",
    "Você escolhe a hora de ir dormir 😴",
    "Eu te amo muito ❤️",
    "Me pergunte 3 coisas e só 2 eu respondo 🤔"
];

let isSpinning = false;
let currentRotation = 0;

function initSpin() {
    drawWheel();
}

function drawWheel() {
    const canvas = document.getElementById('spin-wheel');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 180;
    const sliceAngle = (2 * Math.PI) / wheelPrizes.length;
    
    const colors = [
        'rgba(124,58,237,0.9)',
        'rgba(168,85,247,0.9)',
        'rgba(91,33,182,0.9)',
        'rgba(147,51,234,0.9)',
        'rgba(109,40,217,0.9)',
        'rgba(126,34,206,0.9)'
    ];
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    wheelPrizes.forEach((prize, index) => {
        const startAngle = index * sliceAngle + currentRotation;
        const endAngle = startAngle + sliceAngle;
        
        // Desenhar fatia
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = colors[index % colors.length];
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.3)';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        // Desenhar texto - ajustado para textos maiores
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(startAngle + sliceAngle / 2);
        ctx.textAlign = 'center';
        ctx.fillStyle = 'white';
        
        // Quebrar texto longo em múltiplas linhas
        const maxWidth = radius / 1.3;
        const words = prize.split(' ');
        let line = '';
        let lines = [];
        
        words.forEach(word => {
            const testLine = line + word + ' ';
            ctx.font = 'bold 11px Arial';
            const metrics = ctx.measureText(testLine);
            if (metrics.width > maxWidth && line !== '') {
                lines.push(line.trim());
                line = word + ' ';
            } else {
                line = testLine;
            }
        });
        lines.push(line.trim());
        
        // Desenhar linhas centralizadas
        const lineHeight = 13;
        const startY = -(lines.length - 1) * lineHeight / 2;
        lines.forEach((textLine, i) => {
            ctx.fillText(textLine, radius / 1.8, startY + (i * lineHeight));
        });
        
        ctx.restore();
    });
    
    // Desenhar indicador (setinha embaixo apontando para cima)
    ctx.beginPath();
    ctx.moveTo(centerX, canvas.height - 50);
    ctx.lineTo(centerX - 15, canvas.height - 20);
    ctx.lineTo(centerX + 15, canvas.height - 20);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = 'rgba(168,85,247,1)';
    ctx.lineWidth = 3;
    ctx.stroke();
}

function spinWheel() {
    if (isSpinning) return;
    
    isSpinning = true;
    const button = document.getElementById('spin-button');
    button.disabled = true;
    
    const resultDiv = document.getElementById('spin-result');
    resultDiv.textContent = '';
    
    const spins = 5 + Math.random() * 3;
    const extraDegrees = Math.random() * 360;
    const totalRotation = (spins * 360) + extraDegrees;
    
    const duration = 4000;
    const startTime = Date.now();
    const startRotation = currentRotation;
    
    function animate() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing
        const easeOut = 1 - Math.pow(1 - progress, 3);
        currentRotation = startRotation + (totalRotation * Math.PI / 180) * easeOut;
        
        drawWheel();
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            isSpinning = false;
            button.disabled = false;
            showPrize();
        }
    }
    
    animate();
}

function showPrize() {
    const sliceAngle = (2 * Math.PI) / wheelPrizes.length;
    const normalizedRotation = currentRotation % (2 * Math.PI);
    // Ajustado para pegar o prêmio na parte de baixo (onde está a setinha)
    const adjustedRotation = (2 * Math.PI - normalizedRotation - Math.PI / 2) % (2 * Math.PI);
    const prizeIndex = Math.floor(adjustedRotation / sliceAngle) % wheelPrizes.length;
    
    const resultDiv = document.getElementById('spin-result');
    resultDiv.textContent = wheelPrizes[prizeIndex];
    resultDiv.style.animation = 'correctPulse 0.5s ease';
}


// SLIDESHOW ROMÂNTICO
const slideshowImages = ['foto1.jpeg', 'foto2.jpeg', 'foto3.jpeg', 'foto4.jpg', 'foto5.jpg', 'foto6.jpg', 'foto7.jpg', 'foto8.jpg'];
const slideshowCaptions = [
    'Você ilumina minha vida com seu sorriso 💜',
    'Cada momento ao seu lado é mágico ✨',
    'Meu amor, você é meu tudo 💕',
    'Juntos criamos as melhores memórias 🌟',
    'Te amo mais a cada dia, meu ammr 💖',
    'Você é a razão da minha felicidade 😊',
    'Para sempre ao seu lado, meu amor 💝',
    'Duas vezes mais perfeita 💜✨'
];

let currentSlideIndex = 0;
let slideshowInterval = null;
let isPlaying = true;

function initSlideshow() {
    currentSlideIndex = 0;
    showSlide(0);
    createDots();
    startSlideshow();
}

function showSlide(index) {
    const img = document.getElementById('slideshow-image');
    const caption = document.getElementById('slideshow-caption');
    
    // Garantir que o índice está dentro dos limites
    if (index >= slideshowImages.length) {
        currentSlideIndex = 0;
    } else if (index < 0) {
        currentSlideIndex = slideshowImages.length - 1;
    } else {
        currentSlideIndex = index;
    }
    
    // Animação de transição
    img.style.opacity = '0';
    setTimeout(() => {
        img.src = slideshowImages[currentSlideIndex];
        caption.textContent = slideshowCaptions[currentSlideIndex];
        img.style.opacity = '1';
        updateDots();
    }, 200);
}

function nextSlide() {
    showSlide(currentSlideIndex + 1);
}

function prevSlide() {
    showSlide(currentSlideIndex - 1);
}

function startSlideshow() {
    if (slideshowInterval) {
        clearInterval(slideshowInterval);
    }
    slideshowInterval = setInterval(() => {
        nextSlide();
    }, 4000);
    isPlaying = true;
    updatePlayPauseButton();
}

function stopSlideshow() {
    if (slideshowInterval) {
        clearInterval(slideshowInterval);
        slideshowInterval = null;
    }
    isPlaying = false;
    updatePlayPauseButton();
}

function toggleSlideshow() {
    if (isPlaying) {
        stopSlideshow();
    } else {
        startSlideshow();
    }
}

function updatePlayPauseButton() {
    const btn = document.getElementById('play-pause-btn');
    if (btn) {
        btn.textContent = isPlaying ? '⏸️ Pausar' : '▶️ Reproduzir';
    }
}

function createDots() {
    const dotsContainer = document.getElementById('slideshow-dots');
    dotsContainer.innerHTML = '';
    
    slideshowImages.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = 'slideshow-dot';
        if (index === 0) dot.classList.add('active');
        dot.onclick = () => {
            showSlide(index);
            if (isPlaying) {
                startSlideshow(); // Reiniciar o timer
            }
        };
        dotsContainer.appendChild(dot);
    });
}

function updateDots() {
    const dots = document.querySelectorAll('.slideshow-dot');
    dots.forEach((dot, index) => {
        if (index === currentSlideIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// Limpar intervalo quando fechar o modal
const originalCloseGame = closeGame;
closeGame = function(gameType) {
    if (gameType === 'slideshow') {
        stopSlideshow();
    }
    originalCloseGame(gameType);
};


// ADIVINHE A FOTO
const guessPhotos = ['foto1.jpeg', 'foto2.jpeg', 'foto3.jpeg', 'foto4.jpg', 'foto5.jpg', 'foto6.jpg', 'foto7.jpg', 'foto8.jpg'];
const guessPhotoNames = [
    'Sorriso radiante 😊',
    'Olhar apaixonado 💕', 
    'Momento feliz ✨',
    'Beleza natural 🌸',
    'Alegria pura 🌟',
    'Encantadora 💖',
    'Perfeição 💜',
    'Dupla perfeição 💜✨'
];

let guessScore = 0;
let guessLevel = 1;
let currentGuessPhoto = 0;
let guessAttempts = 0;

function initGuessGame() {
    guessScore = 0;
    guessLevel = 1;
    guessAttempts = 0;
    updateGuessScore();
    loadNewGuessPhoto();
}

function loadNewGuessPhoto() {
    // Escolher foto aleatória
    currentGuessPhoto = Math.floor(Math.random() * guessPhotos.length);
    
    const img = document.getElementById('guess-image');
    const blur = document.getElementById('guess-blur');
    const feedback = document.getElementById('guess-feedback');
    
    img.src = guessPhotos[currentGuessPhoto];
    blur.className = 'guess-blur-overlay';
    feedback.textContent = 'Qual foto é essa? Tente adivinhar!';
    
    guessAttempts = 0;
    createGuessOptions();
}

function createGuessOptions() {
    const container = document.getElementById('guess-options');
    container.innerHTML = '';
    
    // Criar array de índices e embaralhar
    let options = [];
    while (options.length < 4) {
        const randomIndex = Math.floor(Math.random() * guessPhotos.length);
        if (!options.includes(randomIndex)) {
            options.push(randomIndex);
        }
    }
    
    // Garantir que a resposta correta está nas opções
    if (!options.includes(currentGuessPhoto)) {
        options[Math.floor(Math.random() * 4)] = currentGuessPhoto;
    }
    
    // Criar botões
    options.forEach(index => {
        const btn = document.createElement('button');
        btn.className = 'guess-option';
        btn.textContent = guessPhotoNames[index];
        btn.onclick = () => checkGuess(index, btn);
        container.appendChild(btn);
    });
}

function checkGuess(selectedIndex, button) {
    guessAttempts++;
    const feedback = document.getElementById('guess-feedback');
    const blur = document.getElementById('guess-blur');
    const allButtons = document.querySelectorAll('.guess-option');
    
    // Desabilitar todos os botões
    allButtons.forEach(btn => btn.style.pointerEvents = 'none');
    
    if (selectedIndex === currentGuessPhoto) {
        // Resposta correta!
        button.classList.add('correct');
        blur.classList.add('revealed');
        
        const points = Math.max(100 - (guessAttempts - 1) * 30, 10);
        guessScore += points;
        guessLevel++;
        
        feedback.textContent = `Correto! +${points} pontos! 💜`;
        
        updateGuessScore();
        
        setTimeout(() => {
            loadNewGuessPhoto();
        }, 2500);
    } else {
        // Resposta errada
        button.classList.add('wrong');
        
        if (guessAttempts === 1) {
            blur.classList.add('level-2');
            feedback.textContent = 'Ops! Tente novamente... A foto ficou menos borrada! 🔍';
            setTimeout(() => {
                allButtons.forEach(btn => {
                    if (!btn.classList.contains('wrong')) {
                        btn.style.pointerEvents = 'auto';
                    }
                });
            }, 1000);
        } else if (guessAttempts === 2) {
            blur.classList.add('level-3');
            feedback.textContent = 'Quase lá! Mais uma chance... 💜';
            setTimeout(() => {
                allButtons.forEach(btn => {
                    if (!btn.classList.contains('wrong')) {
                        btn.style.pointerEvents = 'auto';
                    }
                });
            }, 1000);
        } else {
            // Última tentativa falhou
            blur.classList.add('revealed');
            feedback.textContent = `Era a ${guessPhotoNames[currentGuessPhoto]}! Próxima foto... 😊`;
            
            // Mostrar resposta correta
            allButtons.forEach(btn => {
                if (btn.textContent === guessPhotoNames[currentGuessPhoto]) {
                    btn.classList.add('correct');
                }
            });
            
            setTimeout(() => {
                loadNewGuessPhoto();
            }, 3000);
        }
    }
}

function updateGuessScore() {
    document.getElementById('guess-score').textContent = guessScore;
    document.getElementById('guess-level').textContent = guessLevel;
}


// MEDIDOR DE FOFURA (Zueira da Baixinha)
const heightMessages = [
    {
        range: [0, 20],
        title: "Nível: Perfeição Absoluta! 💜",
        message: "Você é tão baixinha que cabe no meu coração inteiro! 😍",
        facts: [
            "✨ Tamanho perfeito para abraços apertados",
            "💕 Altura ideal para receber beijos na testa",
            "🎀 Tamanho pocket, fofura gigante",
            "💜 Pequena no tamanho, enorme no meu coração"
        ]
    },
    {
        range: [21, 40],
        title: "Nível: Fofura Máxima! 🐰",
        message: "Baixinha fofa demais! Tamanho ideal para ser carregada no colo! 🥰",
        facts: [
            "🌟 Perfeita para eu te proteger",
            "💖 Cabe perfeitamente nos meus braços",
            "😊 Seu tamanho é a coisa mais fofa",
            "🎈 Pequena e poderosa!"
        ]
    },
    {
        range: [41, 60],
        title: "Nível: Ursinho de Pelúcia! 🐻",
        message: "Você é do tamanho perfeito para ser meu ursinho! 💕",
        facts: [
            "💝 Tamanho ideal para aconchego",
            "✨ Baixinha mas cheia de atitude",
            "🌸 Pequena e maravilhosa",
            "💜 Minha baixinha favorita"
        ]
    },
    {
        range: [61, 80],
        title: "Nível: Coelhinha Fofa! 🐰",
        message: "Baixinha adorável! Você é muito fofa! 😄",
        facts: [
            "🎀 Tamanho de princesa",
            "💕 Pequena mas incrível",
            "✨ Fofura em pessoa",
            "💖 Minha baixinha linda"
        ]
    },
    {
        range: [81, 100],
        title: "Nível: Altura Normal 🧍",
        message: "Ops, você cresceu! Mas continua fofa! 😊",
        facts: [
            "😄 Mas eu prefiro você baixinha",
            "💜 Ainda é minha favorita",
            "✨ Fofura não depende de altura",
            "💕 Perfeita do jeito que é"
        ]
    }
];

function initHeightGame() {
    const result = document.getElementById('height-result');
    const facts = document.getElementById('height-facts');
    const marker = document.getElementById('height-marker');
    const fill = document.getElementById('height-fill');
    
    result.textContent = 'Clique no botão para medir sua fofura!';
    facts.innerHTML = '';
    marker.style.bottom = '0%';
    fill.style.height = '0%';
}

function measureHeight() {
    const marker = document.getElementById('height-marker');
    const fill = document.getElementById('height-fill');
    const result = document.getElementById('height-result');
    const facts = document.getElementById('height-facts');
    
    // Animação de medição
    result.textContent = 'Medindo... 📏';
    facts.innerHTML = '';
    
    // Simular medição com número aleatório (sempre baixinha porque é fofo)
    const height = Math.random() * 60; // 0-60% = sempre nas categorias mais fofas
    
    setTimeout(() => {
        marker.style.bottom = height + '%';
        fill.style.height = height + '%';
        
        setTimeout(() => {
            showHeightResult(height);
        }, 2000);
    }, 500);
}

function showHeightResult(height) {
    const result = document.getElementById('height-result');
    const factsDiv = document.getElementById('height-facts');
    
    // Encontrar mensagem apropriada
    const messageData = heightMessages.find(m => 
        height >= m.range[0] && height <= m.range[1]
    );
    
    result.innerHTML = `
        <div style="font-size: 1.3em; margin-bottom: 10px;">${messageData.title}</div>
        <div style="font-size: 1.1em;">${messageData.message}</div>
    `;
    
    factsDiv.innerHTML = `
        <h3 style="color: #a855f7; margin-bottom: 15px; text-align: center;">
            Vantagens de ser baixinha: 💜
        </h3>
        <ul>
            ${messageData.facts.map(fact => `<li>${fact}</li>`).join('')}
        </ul>
    `;
    
    result.style.animation = 'correctPulse 0.5s ease';
}


// DESENHE UM CORAÇÃO
const drawLoveMessages = [
    "Que lindo! Você desenha tão bem quanto é linda! 💜",
    "Perfeito! Assim como você, meu ammr! 💕",
    "Maravilhoso! Seu coração é tão bonito quanto você! ✨",
    "Incrível! Você é uma artista do amor! 💖",
    "Lindo demais! Como tudo que você faz! 🌟",
    "Que fofo! Igual você! 💝",
    "Adorei! Você é muito talentosa! 💓",
    "Perfeição! Como você sempre é! 💞"
];

let canvas, ctx;
let isDrawing = false;
let currentColor = '#a855f7';
let drawingData = [];

function initDrawGame() {
    canvas = document.getElementById('draw-canvas');
    ctx = canvas.getContext('2d');
    
    // Configurar canvas
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = currentColor;
    
    // Limpar canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawingData = [];
    
    // Eventos de mouse
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);
    
    // Eventos de touch
    canvas.addEventListener('touchstart', handleTouch);
    canvas.addEventListener('touchmove', handleTouch);
    canvas.addEventListener('touchend', stopDrawing);
    
    document.getElementById('draw-result').textContent = 'Desenhe um coração e clique em Verificar!';
    
    // Marcar primeira cor como ativa
    document.querySelectorAll('.color-btn')[0].classList.add('active');
}

function startDrawing(e) {
    isDrawing = true;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    ctx.beginPath();
    ctx.moveTo(x, y);
    drawingData.push({x, y});
}

function draw(e) {
    if (!isDrawing) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    ctx.lineTo(x, y);
    ctx.stroke();
    drawingData.push({x, y});
}

function stopDrawing() {
    isDrawing = false;
}

function handleTouch(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent(e.type === 'touchstart' ? 'mousedown' : 'mousemove', {
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    canvas.dispatchEvent(mouseEvent);
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawingData = [];
    document.getElementById('draw-result').textContent = 'Canvas limpo! Desenhe algo novo!';
}

function changeColor(color) {
    currentColor = color;
    ctx.strokeStyle = color;
    
    // Atualizar botão ativo
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.style.background === color) {
            btn.classList.add('active');
        }
    });
}

function checkDrawing() {
    const result = document.getElementById('draw-result');
    
    if (drawingData.length < 10) {
        result.textContent = 'Desenhe algo primeiro! 💜';
        return;
    }
    
    // Sempre aceita o desenho e mostra mensagem fofa
    const randomMessage = drawLoveMessages[Math.floor(Math.random() * drawLoveMessages.length)];
    result.textContent = randomMessage;
    result.style.animation = 'correctPulse 0.5s ease';
    
    // Adicionar confetes no canvas
    addConfettiToCanvas();
    
    setTimeout(() => {
        result.style.animation = '';
    }, 500);
}

function addConfettiToCanvas() {
    const particles = [];
    const colors = ['#a855f7', '#ec4899', '#f472b6', '#fbbf24'];
    
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: -10,
            size: Math.random() * 6 + 3,
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 2 - 1,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 360
        });
    }
    
    function animateConfetti() {
        particles.forEach((p, index) => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += 5;
            
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation * Math.PI / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();
            
            if (p.y > canvas.height) {
                particles.splice(index, 1);
            }
        });
        
        if (particles.length > 0) {
            requestAnimationFrame(animateConfetti);
        }
    }
    
    animateConfetti();
}


// MUSIC PLAYER
let musicPlaying = false;
const music = document.getElementById('background-music');
const musicToggle = document.getElementById('music-toggle');

function toggleMusic() {
    if (musicPlaying) {
        music.pause();
        musicToggle.classList.remove('playing');
        musicToggle.classList.add('paused');
        musicPlaying = false;
    } else {
        music.play().catch(e => {
            console.log('Erro ao tocar música:', e);
        });
        musicToggle.classList.remove('paused');
        musicToggle.classList.add('playing');
        musicPlaying = true;
    }
}

// Tentar tocar música automaticamente após interação do usuário
document.addEventListener('click', function autoPlayMusic() {
    if (!musicPlaying) {
        music.play().then(() => {
            musicToggle.classList.add('playing');
            musicPlaying = true;
        }).catch(() => {
            // Usuário precisa clicar no botão manualmente
        });
    }
    // Remover listener após primeira tentativa
    document.removeEventListener('click', autoPlayMusic);
}, { once: true });
