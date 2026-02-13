/* ========================================
   Valentine's Day Website - Scripts
   Made with Love ❤️
   ======================================== */

// ========================================
// Opening Gate (Cute Entry Page)
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const openingGate = document.getElementById('openingGate');
    const yesBtn = document.getElementById('gateYesBtn');
    const noBtn = document.getElementById('gateNoBtn');
    const loveMessage = document.getElementById('gateLoveMessage');
    const gateButtons = document.querySelector('.gate-buttons');
    const floatingHeartsContainer = document.getElementById('floatingMiniHearts');
    
    // Create floating mini hearts in the background
    function createMiniHearts() {
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const heart = document.createElement('i');
                heart.className = 'fas fa-heart mini-heart';
                heart.style.left = Math.random() * 100 + '%';
                heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
                heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
                heart.style.animationDelay = (Math.random() * 2) + 's';
                floatingHeartsContainer.appendChild(heart);
                
                // Remove heart after animation
                setTimeout(() => heart.remove(), 7000);
            }, i * 300);
        }
    }
    
    createMiniHearts();
    setInterval(createMiniHearts, 6000);
    
    // Make the "No" button run away!
    let noClickCount = 0;
    const funnyMessages = [
        "Hehe, can't catch me!",
        "Nope, try again!", 
        "I don't think so! 😜",
        "You can't click me!",
        "Just say yes already! 💕",
        "Stop trying! 🙈",
        "I'm too fast for you!"
    ];
    
    noBtn.addEventListener('mouseenter', function(e) {
        noClickCount++;
        
        // Get viewport dimensions
        const maxX = window.innerWidth - noBtn.offsetWidth - 20;
        const maxY = window.innerHeight - noBtn.offsetHeight - 20;
        
        // Random new position
        const newX = Math.max(20, Math.random() * maxX);
        const newY = Math.max(20, Math.random() * maxY);
        
        // Apply position
        noBtn.classList.add('running');
        noBtn.style.left = newX + 'px';
        noBtn.style.top = newY + 'px';
        
        // Change button text randomly
        if (noClickCount > 2) {
            const randomMsg = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
            noBtn.innerHTML = '<i class="fas fa-running"></i> ' + randomMsg;
        }
        
        // After many attempts, make it smaller and faster
        if (noClickCount > 5) {
            noBtn.style.transform = 'scale(0.8)';
            noBtn.style.transition = 'all 0.05s ease';
        }
        
        // Eventually hide it completely
        if (noClickCount > 10) {
            noBtn.style.opacity = '0.5';
            noBtn.innerHTML = '<i class="fas fa-heart-broken"></i> Fine, I give up!';
        }
    });
    
    // Handle "Yes" button click
    yesBtn.addEventListener('click', function() {
        // Hide buttons
        gateButtons.style.display = 'none';
        
        // Show love message
        loveMessage.classList.add('show');
        
        // Create burst of hearts
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const heart = document.createElement('i');
                heart.className = 'fas fa-heart mini-heart';
                heart.style.left = '50%';
                heart.style.top = '50%';
                heart.style.transform = `translate(-50%, -50%) rotate(${Math.random() * 360}deg)`;
                heart.style.fontSize = (Math.random() * 25 + 15) + 'px';
                heart.style.color = `hsl(${340 + Math.random() * 30}, 80%, ${50 + Math.random() * 20}%)`;
                heart.style.animation = `burstHeart${i % 2} 1s ease-out forwards`;
                floatingHeartsContainer.appendChild(heart);
            }, i * 50);
        }
        
        // Add burst animation dynamically
        const style = document.createElement('style');
        style.textContent = `
            @keyframes burstHeart0 {
                to {
                    transform: translate(${Math.random() * 400 - 200}px, ${Math.random() * 400 - 200}px) rotate(360deg) scale(0);
                    opacity: 0;
                }
            }
            @keyframes burstHeart1 {
                to {
                    transform: translate(${Math.random() * 400 - 200}px, ${Math.random() * 400 - 200}px) rotate(-360deg) scale(0);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
        
        // Transition to main content after delay
        setTimeout(() => {
            openingGate.classList.add('hidden');
        }, 2500);
    });
});

// ========================================
// Configuration - CUSTOMIZE THESE!
// ========================================
const CONFIG = {
    // Set your relationship start date (YYYY, Month-1, Day)
    // Example: January 15, 2024 would be: new Date(2024, 0, 15)
    relationshipStartDate: new Date(2025, 4, 26), // May 26, 2025 💕
    
    // Your names (optional - for personalization)
    yourName: "Your Name",
    partnerName: "Her Name",
    
    // Photos configuration - add your photo paths here
    photos: [
        { src: 'photos/photo1.jpg.jpeg', caption: 'Best Day of my Life 💕' },
        { src: 'photos/photo2.jpg.jpeg', caption: 'Best Day of my Life 💕' },
        { src: 'photos/photo3.jpg.jpeg', caption: 'Best Day of my Life 💕' },
        { src: 'photos/photo4.jpg.jpeg', caption: 'Magical Tuk Tuk Ride 🛼' },
        { src: 'photos/photo5.jpg.jpeg', caption: 'That Our First Pic 📸' }
    ]
};

// ========================================
// 100 Reasons I Love You
// ========================================
const reasons = [
    "Your beautiful diva energy that lights up every room",
    "Those mesmerizing eyes that I get lost in every time",
    "Your adorable chubby cheeks that I want to squish forever",
    "Those gorgeous lips that I can't stop staring at",
    "The way you care for everyone around you",
    "Your soft heart that feels everything so deeply",
    "How passionate you are about everything you do",
    "Your stunning eyes that sparkle when you smile",
    "Those perfect cheeks that glow when you blush",
    "Your lips that look even more beautiful when you smile",
    "Your strength that surprises me when I least expect it",
    "The way your eyes light up when you're excited",
    "How you cry during emotional movies - it's adorable",
    "Your caring nature that makes everyone feel loved",
    "Those captivating eyes that tell a thousand stories",
    "Your chubby cheeks that make you look so cute",
    "The fire in your eyes when you're passionate about something",
    "How you can be a total diva one moment and super caring the next",
    "Your gorgeous lips that I dream about kissing",
    "Your sensitive soul that makes you so beautifully human",
    "The depth in your beautiful eyes",
    "Your cheeks that I love to cup in my hands",
    "Those perfect lips that say the sweetest things",
    "The way you stand strong when life gets tough",
    "Your passion for the things and people you love",
    "How your eyes speak when words aren't enough",
    "Your adorable face that I can stare at for hours",
    "Those lips that curl into the prettiest smile",
    "How your tears show just how much you care",
    "Your fierce spirit hidden behind that soft heart",
    "The way your eyes crinkle when you laugh",
    "Your chubby cheeks that make every selfie perfect",
    "How your lips pout when you're thinking",
    "The way you light up when talking about things you love",
    "How caring you are when I'm feeling down",
    "Your stunning eyes that see the best in everyone",
    "Those kissable cheeks that I adore",
    "Your gorgeous lips that whisper I love you",
    "Your emotional depth that makes you so real",
    "The passion you put into everything you do",
    "Your diva moments that make me smile",
    "How your eyes reflect every emotion you feel",
    "Your cute chubby cheeks that I love to kiss",
    "Those beautiful lips that brighten my day",
    "How you feel things so intensely - it's beautiful",
    "Your inner strength that carries you through hard times",
    "The sparkle in your eyes when you see me",
    "Your cheeks that turn rosy when you're shy",
    "How your lips form the most perfect smile",
    "The way you care about the little details",
    "Your passionate heart that loves without limits",
    "Those deep, expressive eyes that melt my heart",
    "Your adorable chubby cheeks that make you unique",
    "The way your lips taste when I kiss them",
    "How you can cry one minute and be brave the next",
    "Your loving nature that makes you irreplaceable",
    "The innocence in your beautiful eyes",
    "Your perfect cheeks that fit in my hands",
    "Those gorgeous lips that I could kiss forever",
    "The way you express your emotions so openly",
    "Your determination when you set your mind to something",
    "How your eyes dance when you're happy",
    "Your chubby cheeks that make you look angelic",
    "The curve of your beautiful lips",
    "How deeply you love the people in your life",
    "Your diva confidence that makes you unstoppable",
    "Those mesmerizing eyes that haunt my dreams",
    "Your soft cheeks that feel like heaven",
    "How your lips speak words of love",
    "The way your caring heart touches everyone around you",
    "How you're not afraid to show your vulnerable side",
    "The way your eyes get watery when you're emotional",
    "Your squishable cheeks that are my weakness",
    "Those irresistible lips that call out to me",
    "Your passionate dedication to everything you believe in",
    "The strength you show even when you feel like crying",
    "Your eyes that are the windows to your beautiful soul",
    "Your cheeks that blush so beautifully",
    "How your lips curl when you're being mischievous",
    "Your ability to make everyone feel special",
    "How your emotions make every moment more meaningful",
    "Those bewitching eyes I fell in love with",
    "Your adorable puffy cheeks after you wake up",
    "The way your lips tremble when you're about to cry",
    "Your bold and beautiful personality",
    "The way you care even about strangers",
    "Your soft tears that show your pure heart",
    "How fiercely you love and protect what's yours",
    "Your beautiful balance of strength and sensitivity",
    "Those gorgeous eyes that I noticed from your first snap",
    "Your cute chubby cheeks in every photo",
    "How your lips looked that day at the railway station",
    "Your nurturing spirit that makes me feel safe",
    "The way you fight for what you believe in",
    "Your complete gorgeous face that captured my heart",
    "Everything about your beautiful features",
    "How every part of you is perfect to me",
    "Your diva attitude that I absolutely adore",
    "Everything that makes you uniquely YOU",
    "Simply because you're my Harshini ❤️"
];

// ========================================
// Date Ideas for the Jar
// ========================================
const dateIdeas = [
    "Sunset picnic in the park 🌅",
    "Cook a fancy dinner together 👩‍🍳",
    "Movie marathon night 🎬",
    "Stargazing adventure 🌟",
    "Beach day getaway 🏖️",
    "Hiking to a scenic spot 🥾",
    "Spa day at home 💆",
    "Visit a museum together 🏛️",
    "Take a dance class 💃",
    "Road trip to somewhere new 🚗",
    "Game night marathon 🎮",
    "Breakfast in bed date 🍳",
    "Photography walk in the city 📸",
    "Wine and paint night 🎨",
    "Visit an aquarium 🐠",
    "Couples massage session 💕",
    "Learn to make sushi together 🍱",
    "Watch the sunrise together 🌄",
    "Indoor camping night ⛺",
    "Visit a botanical garden 🌸",
    "Take a cooking class 👨‍🍳",
    "Karaoke night 🎤",
    "Visit a local fair or carnival 🎡",
    "Book shopping date 📚",
    "Ice cream tour 🍦",
    "Volunteer together ❤️",
    "Couples workout 💪",
    "Visit a comedy show 😂",
    "Go-kart racing 🏎️",
    "Pottery making class 🏺",
    "Build a blanket fort 🏰",
    "Visit a winery 🍷",
    "Paddle boating 🚣",
    "Play mini golf ⛳",
    "Make homemade pizza 🍕",
    "Farmers market morning 🥬",
    "Escape room challenge 🔑",
    "Hot air balloon ride 🎈",
    "Couples photoshoot 📷",
    "Try a new cuisine 🍜",
    "Visit an animal sanctuary 🐕",
    "Learn a new language together 🗣️",
    "Night of board games 🎲",
    "Visit a concert 🎵",
    "Create a scrapbook together 📖",
    "Ice skating or roller skating ⛸️",
    "Pack a surprise date 🎁",
    "Watch old home videos 📼",
    "Write love letters to each other 💌",
    "Recreate your first date ❤️"
];

// ========================================
// Love Coupons
// ========================================
const coupons = [
    { icon: 'fa-hug', text: 'One Free Hug - Anytime, Anywhere' },
    { icon: 'fa-kiss-wink-heart', text: 'Unlimited Kisses for a Day' },
    { icon: 'fa-bed', text: 'Breakfast in Bed' },
    { icon: 'fa-hand-sparkles', text: 'Full Body Massage' },
    { icon: 'fa-film', text: 'Movie Night Your Choice' },
    { icon: 'fa-utensils', text: 'Dinner Made for You' },
    { icon: 'fa-car', text: 'An Adventure of Your Choice' },
    { icon: 'fa-couch', text: 'Couch Cuddle Session' },
    { icon: 'fa-moon', text: 'Full Night of Pampering' },
    { icon: 'fa-heart', text: 'One "Yes" to Anything' }
];

// ========================================
// DOM Elements
// ========================================
const loadingScreen = document.getElementById('loadingScreen');
const heartsContainer = document.getElementById('heartsContainer');
const musicToggle = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const quoteCards = document.querySelectorAll('.quote-card');
const dots = document.querySelectorAll('.dot');
const lightbox = document.getElementById('lightbox');
const modal = document.getElementById('giftModal');
const bigHeart = document.getElementById('bigHeart');
const reasonsScroll = document.getElementById('reasonsScroll');

// ========================================
// Loading Screen
// ========================================
window.addEventListener('load', () => {
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        createFloatingHearts();
        startQuoteCarousel();
    }, 2000);
});

// ========================================
// Floating Hearts Background
// ========================================
function createFloatingHearts() {
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💘', '💝', '♥️'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 10000);
    }, 500);
}

// ========================================
// Cursor Sparkle Effect
// ========================================
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.95) {
        createSparkle(e.clientX, e.clientY);
    }
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.background = `hsl(${Math.random() * 60 + 330}, 100%, 70%)`;
    document.body.appendChild(sparkle);
    
    setTimeout(() => sparkle.remove(), 600);
}

// ========================================
// Music Toggle
// ========================================
let isPlaying = false;
musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicToggle.classList.remove('playing');
    } else {
        bgMusic.play().catch(() => {
            console.log('Music autoplay prevented');
        });
        musicToggle.classList.add('playing');
    }
    isPlaying = !isPlaying;
});

// ========================================
// Navigation
// ========================================
// Scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Hamburger menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ========================================
// Countdown Timer
// ========================================
function updateCountdown() {
    const now = new Date();
    const diff = now - CONFIG.relationshipStartDate;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = String(days).padStart(3, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();

// ========================================
// Quote Carousel
// ========================================
let currentQuote = 0;

function startQuoteCarousel() {
    setInterval(() => {
        quoteCards[currentQuote].classList.remove('active');
        dots[currentQuote].classList.remove('active');
        currentQuote = (currentQuote + 1) % quoteCards.length;
        quoteCards[currentQuote].classList.add('active');
        dots[currentQuote].classList.add('active');
    }, 4000);
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        quoteCards[currentQuote].classList.remove('active');
        dots[currentQuote].classList.remove('active');
        currentQuote = index;
        quoteCards[currentQuote].classList.add('active');
        dots[currentQuote].classList.add('active');
    });
});

// ========================================
// 100 Reasons Display
// ========================================
let currentReason = 0;

function displayReason(index) {
    reasonsScroll.innerHTML = `
        <div class="reason-number">#${index + 1}</div>
        <p class="reason-text">${reasons[index]}</p>
    `;
    document.getElementById('reasonCounter').textContent = `${index + 1} / ${reasons.length}`;
}

displayReason(0);

document.getElementById('nextReason').addEventListener('click', () => {
    currentReason = (currentReason + 1) % reasons.length;
    displayReason(currentReason);
    createHeartBurst();
});

document.getElementById('prevReason').addEventListener('click', () => {
    currentReason = (currentReason - 1 + reasons.length) % reasons.length;
    displayReason(currentReason);
});

// ========================================
// Gallery Lightbox
// ========================================
const galleryItems = document.querySelectorAll('.gallery-item');
let currentImage = 0;

galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        currentImage = index;
        openLightbox(index);
    });
});

function openLightbox(index) {
    const photo = CONFIG.photos[index];
    document.getElementById('lightboxImg').src = photo.src;
    document.getElementById('lightboxCaption').textContent = photo.caption;
    lightbox.classList.add('active');
}

document.querySelector('.lightbox-close').addEventListener('click', () => {
    lightbox.classList.remove('active');
});

document.querySelector('.lightbox-next').addEventListener('click', () => {
    currentImage = (currentImage + 1) % CONFIG.photos.length;
    openLightbox(currentImage);
});

document.querySelector('.lightbox-prev').addEventListener('click', () => {
    currentImage = (currentImage - 1 + CONFIG.photos.length) % CONFIG.photos.length;
    openLightbox(currentImage);
});

// Close lightbox on escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        lightbox.classList.remove('active');
        modal.classList.remove('active');
    }
});

// ========================================
// Gift Modals
// ========================================
function claimGift(giftType) {
    const modalBody = document.getElementById('modalBody');
    
    switch(giftType) {
        case 'rose':
            modalBody.innerHTML = `
                <div class="modal-emoji">🌹</div>
                <h2>A Rose For My Rose</h2>
                <p>Just like this rose, my love for you will never fade. You are the most beautiful flower in my garden of life.</p>
                <p style="margin-top: 20px; color: #c9184a; font-style: italic;">"A single rose can be my garden... a single friend, my world." - You are both to me.</p>
            `;
            break;
            
        case 'coupons':
            let couponHTML = `
                <div class="modal-emoji">🎟️</div>
                <h2>Your Love Coupons</h2>
                <p>Redeem anytime, no expiration date!</p>
                <div class="coupon-list">
            `;
            coupons.forEach(coupon => {
                couponHTML += `
                    <div class="coupon-item">
                        <i class="fas ${coupon.icon}"></i>
                        <span>${coupon.text}</span>
                    </div>
                `;
            });
            couponHTML += '</div>';
            modalBody.innerHTML = couponHTML;
            break;
            
        case 'star':
            modalBody.innerHTML = `
                <h2>Your Star Certificate</h2>
                <div class="star-display"></div>
                <p><strong>Star Name:</strong> Harshini Star ⭐</p>
                <p><strong>Location:</strong> In My Heart's Galaxy</p>
                <p><strong>Brightness:</strong> Brighter than all others ✨</p>
                <p style="margin-top: 20px; font-style: italic;">Every time you look up at the night sky, remember there's a star shining just for you, just like how you shine in my life.</p>
            `;
            break;
            
        case 'promise':
            modalBody.innerHTML = `
                <div class="modal-emoji">💍</div>
                <h2>My Promise To You</h2>
                <p><strong>I promise to:</strong></p>
                <p>💕 Love you unconditionally, every single day</p>
                <p>🤗 Be there for you in good times and bad</p>
                <p>😊 Make you laugh when you want to cry</p>
                <p>🌟 Support your dreams as my own</p>
                <p>🏠 Build a beautiful life together with you</p>
                <p>❤️ Choose you, over and over again, forever</p>
                <p style="margin-top: 20px; font-family: 'Dancing Script', cursive; font-size: 24px; color: #c9184a;">This is my solemn promise to you, my love.</p>
            `;
            break;
            
        case 'playlist':
            modalBody.innerHTML = `
                <div class="modal-emoji">🎵</div>
                <h2>Our Love Playlist</h2>
                <p>Songs that tell our story:</p>
                <div style="text-align: left; margin-top: 20px;">
                    <p>🎵 "Perfect" - Ed Sheeran</p>
                    <p>🎵 "All of Me" - John Legend</p>
                    <p>🎵 "Thinking Out Loud" - Ed Sheeran</p>
                    <p>🎵 "A Thousand Years" - Christina Perri</p>
                    <p>🎵 "Can't Help Falling in Love" - Elvis</p>
                    <p>🎵 "Lover" - Taylor Swift</p>
                    <p>🎵 "At Last" - Etta James</p>
                    <p>🎵 "I Will Always Love You" - Whitney Houston</p>
                </div>
                <p style="margin-top: 20px; font-style: italic;">Every song reminds me of you ❤️</p>
            `;
            break;
            
        case 'dates':
            const randomDate = dateIdeas[Math.floor(Math.random() * dateIdeas.length)];
            modalBody.innerHTML = `
                <div class="modal-emoji">🎲</div>
                <h2>Date Jar Pick</h2>
                <p>Your random date idea is:</p>
                <div style="background: linear-gradient(135deg, #ffecd2, #fcb69f); padding: 30px; border-radius: 20px; margin: 20px 0;">
                    <p style="font-size: 24px; font-weight: bold; color: #c9184a;">${randomDate}</p>
                </div>
                <button class="gift-btn" onclick="claimGift('dates')" style="margin-top: 10px;">
                    <i class="fas fa-dice"></i> Pick Another
                </button>
                <div class="date-ideas">
                    ${dateIdeas.slice(0, 10).map(idea => `<span class="date-tag">${idea}</span>`).join('')}
                </div>
            `;
            break;
    }
    
    modal.classList.add('active');
    createConfetti();
}

function closeModal() {
    modal.classList.remove('active');
}

// Close modal on outside click
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// ========================================
// Big Heart Interaction
// ========================================
const heartMessages = [
    "I Love You! ❤️",
    "You're My Everything! 💕",
    "Forever Yours! 💖",
    "My Soulmate! 💗",
    "You Complete Me! 💓",
    "My Heart Is Yours! 💘",
    "Always & Forever! 💝",
    "You Are My World! ♥️",
    "Crazy About You! 😍",
    "My Happy Place! 🥰"
];

bigHeart.addEventListener('click', () => {
    const randomMessage = heartMessages[Math.floor(Math.random() * heartMessages.length)];
    bigHeart.querySelector('.heart-text').textContent = randomMessage;
    createHeartBurst();
    createConfetti();
});

// ========================================
// Heart Burst Effect
// ========================================
function createHeartBurst() {
    const hearts = ['❤️', '💕', '💖', '💗', '💓'];
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
            heart.style.animation = 'none';
            heart.style.transform = `translate(-50%, -50%) rotate(${Math.random() * 360}deg)`;
            heart.style.zIndex = '9999';
            document.body.appendChild(heart);
            
            // Animate outward
            const angle = (i / 20) * Math.PI * 2;
            const distance = Math.random() * 200 + 100;
            const endX = Math.cos(angle) * distance;
            const endY = Math.sin(angle) * distance;
            
            heart.animate([
                { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
                { transform: `translate(calc(-50% + ${endX}px), calc(-50% + ${endY}px)) scale(0)`, opacity: 0 }
            ], {
                duration: 1000,
                easing: 'ease-out'
            });
            
            setTimeout(() => heart.remove(), 1000);
        }, i * 50);
    }
}

// ========================================
// Confetti Effect
// ========================================
function createConfetti() {
    const colors = ['#ff6b9d', '#ff8fab', '#ffc2d1', '#c9184a', '#ff4d6d', '#ffb3c1'];
    const emojis = ['❤️', '💕', '💖', '✨', '💗', '🌹'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.innerHTML = Math.random() > 0.5 
                ? emojis[Math.floor(Math.random() * emojis.length)]
                : '';
            
            if (!confetti.innerHTML) {
                confetti.style.width = (Math.random() * 10 + 5) + 'px';
                confetti.style.height = (Math.random() * 10 + 5) + 'px';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            }
            
            confetti.style.fontSize = (Math.random() * 15 + 15) + 'px';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 4000);
        }, i * 30);
    }
}

// ========================================
// Scroll Animations
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.timeline-item, .gift-card, .gallery-item').forEach(el => {
    el.classList.add('animate-on-scroll');
    observer.observe(el);
});

// ========================================
// Smooth Scroll for Navigation
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// Parallax Effect on Scroll
// ========================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

// ========================================
// Typing Effect for Hero Title
// ========================================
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

// ========================================
// Easter Egg: Konami Code
// ========================================
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateEasterEgg() {
    // Create massive heart explosion
    for (let i = 0; i < 100; i++) {
        setTimeout(() => createHeartBurst(), i * 50);
    }
    
    // Show special message
    const easterEggModal = document.createElement('div');
    easterEggModal.className = 'modal active';
    easterEggModal.innerHTML = `
        <div class="modal-content">
            <div style="text-align: center;">
                <div class="modal-emoji">🎉❤️🎉</div>
                <h2>You Found The Secret!</h2>
                <p>Just like you found the way to my heart, you found this Easter egg!</p>
                <p style="font-size: 60px; margin: 20px 0;">💕🥰💕</p>
                <p>I love you to infinity and beyond!</p>
                <button class="gift-btn" onclick="this.closest('.modal').remove()">
                    <i class="fas fa-heart"></i> I Love You Too!
                </button>
            </div>
        </div>
    `;
    document.body.appendChild(easterEggModal);
}

// ========================================
// Touch Events for Mobile
// ========================================
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchEndX - touchStartX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (lightbox.classList.contains('active')) {
            if (diff > 0) {
                // Swipe right - previous
                document.querySelector('.lightbox-prev').click();
            } else {
                // Swipe left - next
                document.querySelector('.lightbox-next').click();
            }
        }
    }
}

// ========================================
// Auto-scroll Reasons
// ========================================
let autoScrollInterval;

function startAutoScroll() {
    autoScrollInterval = setInterval(() => {
        currentReason = (currentReason + 1) % reasons.length;
        displayReason(currentReason);
    }, 5000);
}

function stopAutoScroll() {
    clearInterval(autoScrollInterval);
}

// Start auto-scroll when reasons section is in view
const reasonsSection = document.getElementById('reasons');
const reasonsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startAutoScroll();
        } else {
            stopAutoScroll();
        }
    });
}, { threshold: 0.5 });

if (reasonsSection) {
    reasonsObserver.observe(reasonsSection);
}

// ========================================
// Initialize
// ========================================
console.log('💕 Made with love for a very special person 💕');
console.log('🔐 Try the Konami Code for a surprise!');
