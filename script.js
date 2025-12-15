// Анимированный курсор
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

let mouseX = 0;
let mouseY = 0;
let outlineX = 0;
let outlineY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
});

// Плавное следование курсора
function animateOutline() {
    outlineX += (mouseX - outlineX) * 0.1;
    outlineY += (mouseY - outlineY) * 0.1;
    
    cursorOutline.style.left = outlineX + 'px';
    cursorOutline.style.top = outlineY + 'px';
    
    requestAnimationFrame(animateOutline);
}
animateOutline();

// Эффекты при наведении
document.querySelectorAll('button, .bento-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorDot.style.transform = 'scale(2)';
        cursorOutline.style.transform = 'scale(1.5)';
    });
    
    el.addEventListener('mouseleave', () => {
        cursorDot.style.transform = 'scale(1)';
        cursorOutline.style.transform = 'scale(1)';
    });
});

// Создание частиц
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Случайная позиция
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Случайная задержка анимации
        particle.style.animationDelay = Math.random() * 6 + 's';
        
        // Случайный размер
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        particlesContainer.appendChild(particle);
    }
}

// Простая реализация AOS (Animate On Scroll)
function initAOS() {
    const elements = document.querySelectorAll('[data-aos]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, parseInt(entry.target.dataset.aosDelay) || 0);
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(el => observer.observe(el));
}

// Генератор мотивации
const motivationQuotes = [
    "Даня, ты справляешься с любыми вызовами! 💪",
    "Каждая неудача делает тебя сильнее! 🔥",
    "Ты - настоящий герой своей истории! 🦸‍♂️",
    "Твоя стойкость вдохновляет! ⭐",
    "Завтра будет лучше, потому что ты не сдаёшься! 🌅",
    "Ты превращаешь препятствия в возможности! 🚀",
    "Твоя сила духа безгранична! ✨",
    "Каждый день ты становишься лучше! 📈",
    "Ты можешь всё, что захочешь! 🎯",
    "Мир нуждается в таких, как ты! 🌍"
];

document.getElementById('motivationBtn').addEventListener('click', function() {
    const motivationText = document.getElementById('motivationText');
    const randomQuote = motivationQuotes[Math.floor(Math.random() * motivationQuotes.length)];
    
    // Скрываем текст
    motivationText.classList.remove('show');
    
    setTimeout(() => {
        motivationText.textContent = randomQuote;
        motivationText.classList.add('show');
        
        // Добавляем эффект вибрации кнопке
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = 'shake 0.5s ease-in-out';
        }, 10);
    }, 200);
});

// Анимация тряски для кнопки
const shakeKeyframes = `
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
}`;

const styleSheet = document.createElement('style');
styleSheet.textContent = shakeKeyframes;
document.head.appendChild(styleSheet);

// Параллакс эффект для плавающих элементов
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-cube, .floating-sphere, .floating-pyramid');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.2);
        element.style.transform = `translateY(${scrolled * speed}px) rotateX(${scrolled * 0.1}deg) rotateY(${scrolled * 0.1}deg)`;
    });
});

// Эффект печатной машинки для заголовка
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Интерактивные эффекты для карточек
document.querySelectorAll('.bento-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
    });
});

// Добавление звездочек при клике
document.addEventListener('click', (e) => {
    createStars(e.clientX, e.clientY);
});

function createStars(x, y) {
    for (let i = 0; i < 5; i++) {
        const star = document.createElement('div');
        star.innerHTML = '✨';
        star.style.position = 'fixed';
        star.style.left = x + 'px';
        star.style.top = y + 'px';
        star.style.pointerEvents = 'none';
        star.style.zIndex = '10000';
        star.style.fontSize = '20px';
        
        const angle = (Math.PI * 2 * i) / 5;
        const velocity = 100;
        
        document.body.appendChild(star);
        
        star.animate([
            {
                transform: 'translate(0, 0) scale(1)',
                opacity: 1
            },
            {
                transform: `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => star.remove();
    }
}

// Инициализация всех эффектов
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    initAOS();
    
    // Задержка для загрузки шрифтов
    setTimeout(() => {
        const glitchText = document.querySelector('.glitch-text');
        if (glitchText) {
            const originalText = glitchText.textContent;
            typeWriter(glitchText, originalText, 150);
        }
    }, 500);
});

// Добавление эффекта свечения при скролле
window.addEventListener('scroll', () => {
    const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    document.body.style.background = `
        radial-gradient(circle at ${scrollPercent}% 50%, 
        rgba(102, 126, 234, 0.1) 0%, 
        rgba(10, 10, 10, 1) 50%)
    `;
});

// Эффект дождя из эмодзи при достижении финальной секции
const finalSection = document.querySelector('.final-section');
let emojiRainCreated = false;

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !emojiRainCreated) {
            createEmojiRain();
            emojiRainCreated = true;
        }
    });
});

observer.observe(finalSection);

function createEmojiRain() {
    const emojis = ['🌟', '💫', '⭐', '✨', '🎉', '🎊', '💖', '🔥', '💪', '🚀'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const emoji = document.createElement('div');
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            emoji.style.position = 'fixed';
            emoji.style.left = Math.random() * 100 + 'vw';
            emoji.style.top = '-50px';
            emoji.style.fontSize = '30px';
            emoji.style.pointerEvents = 'none';
            emoji.style.zIndex = '1000';
            
            document.body.appendChild(emoji);
            
            emoji.animate([
                {
                    transform: 'translateY(-50px) rotate(0deg)',
                    opacity: 1
                },
                {
                    transform: 'translateY(100vh) rotate(360deg)',
                    opacity: 0
                }
            ], {
                duration: 3000 + Math.random() * 2000,
                easing: 'linear'
            }).onfinish = () => emoji.remove();
        }, i * 200);
    }
}