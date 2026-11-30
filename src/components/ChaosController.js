// Chaos Controller - Making Labubu's personality come alive through frustrating interactions

class ChaosController {
    constructor() {
        this.dodgeAttempts = 0;
        this.spinAttempts = 0;
        this.init();
    }

    init() {
        this.setupDodgeButton();
        this.setupSpinningButton();
        this.setupFloatingThoughts();
        this.setupCursorTrail();
        this.setupRandomAnimations();
        this.setupScrollEffects();
        this.setupTestimonialWiggle();
        this.setupEasterEggs();
        this.setupKonamiCode();
        this.setupTableRowHover();
        this.setupActivismSection();
        this.setupHeaderBlur();
        this.setupCardStack();
    }

    // Button that dodges the cursor
    setupDodgeButton() {
        const dodgeBtn = document.getElementById('dodgeBtn');
        if (!dodgeBtn) return;

        let dodgeCount = 0;

        dodgeBtn.addEventListener('mouseenter', () => {
            if (dodgeCount < 3) {
                const maxX = window.innerWidth - dodgeBtn.offsetWidth - 100;
                const maxY = window.innerHeight - dodgeBtn.offsetHeight - 100;

                const randomX = Math.random() * maxX;
                const randomY = Math.random() * maxY;

                dodgeBtn.style.position = 'fixed';
                dodgeBtn.style.left = randomX + 'px';
                dodgeBtn.style.top = randomY + 'px';
                dodgeBtn.style.zIndex = '1000';

                dodgeCount++;

                // Add taunting messages
                const taunts = [
                    'Nice try! 😈',
                    'Too slow!',
                    'Okay fine, you can click me now'
                ];
                dodgeBtn.textContent = taunts[dodgeCount - 1];
            } else {
                // After 3 attempts, make it catchable
                dodgeBtn.textContent = "Okay fine, you can click me now";
                dodgeBtn.classList.add('animate__animated', 'animate__tada');
            }
        });

        dodgeBtn.addEventListener('click', () => {
            dodgeBtn.textContent = "Haha! You got me! 🎉";
            dodgeBtn.classList.remove('dodge-button');
            dodgeBtn.classList.add('animate__animated', 'animate__heartBeat');

            // Show a floating thought
            this.showFloatingThought("You're persistent, I like that!");
        });
    }

    // Spinning button that spins faster on hover
    setupSpinningButton() {
        const spinBtn = document.getElementById('believeBtn');
        if (!spinBtn) return;

        let clickCount = 0;

        spinBtn.addEventListener('click', () => {
            clickCount++;

            if (clickCount < 2) {
                spinBtn.classList.add('animate__animated', 'animate__wobble');
                setTimeout(() => {
                    spinBtn.classList.remove('animate__wobble');
                }, 1000);

                const messages = [
                    'One more time with feeling!',
                    'One more time with feeling!'
                ];
                spinBtn.textContent = messages[clickCount - 1];
            } else {
                // Success!
                const thanksMsg = document.getElementById('thanksMsg');
                thanksMsg.classList.remove('hidden');
                spinBtn.classList.add('animate__animated', 'animate__bounceOut');

                setTimeout(() => {
                    spinBtn.style.display = 'none';
                }, 1000);

                // Confetti effect
                this.triggerConfetti();
            }
        });
    }

    // Floating thoughts that appear randomly
    setupFloatingThoughts() {
        const thoughts = [
            "Moral panic is so 1980s",
            "Pazuzu gets it",
            "Check your pastor's search history, not my design specs",
            "Your fear is performative",
            "Satan's at CPAC, not in my product line",
            "Maybe read a book about Mesopotamian demons before commenting",
            "Still less evil than prosperity gospel"
        ];

        setInterval(() => {
            if (Math.random() > 0.8) { // 20% chance every interval
                const randomThought = thoughts[Math.floor(Math.random() * thoughts.length)];
                this.showFloatingThought(randomThought);
            }
        }, 20000); // Every 20 seconds

        // Show first thought after 3 seconds
        setTimeout(() => {
            this.showFloatingThought(thoughts[6]);
        }, 3000);
    }

    showFloatingThought(message) {
        const container = document.getElementById('floatingThoughts');
        if (!container) return;

        container.querySelector('p').textContent = message;
        container.classList.remove('hidden');
        container.classList.add('animate__animated', 'animate__bounceInRight');

        setTimeout(() => {
            container.classList.remove('animate__bounceInRight');
            container.classList.add('animate__bounceOutRight');

            setTimeout(() => {
                container.classList.add('hidden');
                container.classList.remove('animate__bounceOutRight');
            }, 1000);
        }, 5000);
    }

    // Cursor trail effect
    setupCursorTrail() {
        let lastTrail = 0;
        document.addEventListener('mousemove', (e) => {
            const now = Date.now();

            // Throttle trail creation
            if (now - lastTrail < 150) return;
            lastTrail = now;

            if (Math.random() > 0.85) { // Only create trail 15% of the time
                const trail = document.createElement('div');
                trail.className = 'cursor-trail';
                trail.style.left = e.pageX + 'px';
                trail.style.top = e.pageY + 'px';

                document.body.appendChild(trail);

                setTimeout(() => {
                    trail.remove();
                }, 1000);
            }
        });
    }

    // Random animations on elements
    setupRandomAnimations() {
        const sections = document.querySelectorAll('section');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const randomAnimations = [
                        'animate__fadeInUp',
                        'animate__fadeInLeft',
                        'animate__fadeInRight',
                        'animate__zoomIn',
                        'animate__bounceIn',
                        'animate__slideInUp'
                    ];

                    const randomAnim = randomAnimations[Math.floor(Math.random() * randomAnimations.length)];

                    if (!entry.target.classList.contains('animate__animated')) {
                        entry.target.classList.add('animate__animated', randomAnim);
                    }
                }
            });
        }, { threshold: 0.1 });

        sections.forEach(section => {
            if (!section.classList.contains('animate__animated')) {
                observer.observe(section);
            }
        });
    }

    // Scroll effects
    setupScrollEffects() {
        let scrollTimeout;

        window.addEventListener('scroll', () => {
            // Add shake class to elements
            const shakeElements = document.querySelectorAll('.shake-on-scroll');
            shakeElements.forEach(el => {
                el.style.animation = 'none';
                setTimeout(() => {
                    el.style.animation = 'subtleShake 0.5s ease-in-out';
                }, 10);
            });

            // Clear previous timeout
            clearTimeout(scrollTimeout);

            // Random floating thought on long scrolls
            scrollTimeout = setTimeout(() => {
                if (Math.random() > 0.6) {
                    this.showFloatingThought("Still scrolling? I respect the dedication.");
                }
            }, 2000);
        });
    }

    // Make testimonials wiggle on hover
    setupTestimonialWiggle() {
        const testimonials = document.querySelectorAll('.bg-gradient-to-br.from-pink-50');
        testimonials.forEach(card => {
            card.classList.add('wiggle');

            card.addEventListener('mouseenter', () => {
                card.style.transform = `rotate(${Math.random() * 6 - 3}deg)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'rotate(0deg)';
            });
        });
    }

    // Confetti effect
    triggerConfetti() {
        const colors = ['#ff69b4', '#8b5cf6', '#3b82f6', '#10b981', '#f59e0b'];
        const confettiCount = 30;

        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.left = Math.random() * window.innerWidth + 'px';
                confetti.style.top = '-10px';
                confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
                confetti.style.zIndex = '10000';
                confetti.style.pointerEvents = 'none';

                document.body.appendChild(confetti);

                const fallDuration = 2000 + Math.random() * 1000;
                const fallDistance = window.innerHeight + 20;
                const drift = (Math.random() - 0.5) * 200;

                confetti.animate([
                    {
                        transform: 'translateY(0) translateX(0) rotate(0deg)',
                        opacity: 1
                    },
                    {
                        transform: `translateY(${fallDistance}px) translateX(${drift}px) rotate(${Math.random() * 720}deg)`,
                        opacity: 0
                    }
                ], {
                    duration: fallDuration,
                    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                });

                setTimeout(() => {
                    confetti.remove();
                }, fallDuration);
            }, i * 30);
        }
    }

    // Easter eggs setup
    setupEasterEggs() {
        const easterEgg = document.querySelector('.easter-egg');
        if (!easterEgg) return;

        let clickCount = 0;

        easterEgg.addEventListener('click', () => {
            clickCount++;

            const answer = easterEgg.querySelector('.hidden-answer');

            if (clickCount === 1) {
                answer.textContent = "Really? You're still clicking? Okay, one more time...";
                easterEgg.classList.add('animate__animated', 'animate__shakeX');
                setTimeout(() => {
                    easterEgg.classList.remove('animate__shakeX');
                }, 1000);
            } else if (clickCount === 2) {
                answer.textContent = "FINE! You win! Here's your surprise...";
                this.triggerConfetti();
            } else if (clickCount === 3) {
                answer.textContent = "🎉 You found the secret! You're persistent, I'll give you that.";
                this.showFloatingThought("Got you! 😂");
                this.triggerConfetti();
            } else {
                this.triggerConfetti();
                answer.textContent = "Okay you're just clicking for fun now. I respect that! 🎉";
            }
        });
    }

    // Konami code easter egg
    setupKonamiCode() {
        const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
        let konamiIndex = 0;

        document.addEventListener('keydown', (e) => {
            if (e.key === konamiCode[konamiIndex]) {
                konamiIndex++;

                if (konamiIndex === konamiCode.length) {
                    // Konami code activated!
                    this.activateChaoticMode();
                    konamiIndex = 0;
                }
            } else {
                konamiIndex = 0;
            }
        });
    }

    activateChaoticMode() {
        this.showFloatingThought("🎮 CHAOTIC MODE ACTIVATED! 🎮");

        // Make everything rainbow (no rotation)
        document.body.style.animation = 'colorShift 2s ease-in-out infinite';

        // Rain confetti
        this.triggerConfetti();
        setTimeout(() => this.triggerConfetti(), 1000);
        setTimeout(() => this.triggerConfetti(), 2000);
        setTimeout(() => this.triggerConfetti(), 3000);

        // Reset after 5 seconds
        setTimeout(() => {
            document.body.style.animation = '';
            this.showFloatingThought("Back to normal... or am I? 😈");
        }, 5000);
    }

    // Make table rows react to hover
    setupTableRowHover() {
        const tableRows = document.querySelectorAll('tbody tr');

        tableRows.forEach(row => {
            row.addEventListener('mouseenter', () => {
                row.style.transform = 'scale(1.02)';
                row.style.backgroundColor = 'rgba(255, 105, 180, 0.1)';
                row.style.transition = 'all 0.2s ease';
            });

            row.addEventListener('mouseleave', () => {
                row.style.transform = 'scale(1)';
                row.style.backgroundColor = '';
            });
        });
    }

    // Add emphasis to activism section
    setupActivismSection() {
        const activismSection = document.querySelector('.bg-gradient-to-br.from-gray-800');
        if (!activismSection) return;

        // Observation callback to trigger special effects
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Show a strong message when this section comes into view
                    setTimeout(() => {
                        this.showFloatingThought("Finally. Let's talk about ACTUAL problems.");
                    }, 500);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(activismSection);

        // Add extra shake to action cards on hover
        const actionCards = activismSection.querySelectorAll('a, div.bg-white');
        actionCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.classList.add('animate__animated', 'animate__tada');
                setTimeout(() => {
                    card.classList.remove('animate__tada');
                }, 1000);
            });
        });
    }

    // Setup header blur on scroll
    setupHeaderBlur() {
        const header = document.querySelector('.header-blur');
        if (!header) return;

        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            lastScroll = currentScroll;
        });
    }

    // Setup card stack for FAQ
    setupCardStack() {
        const cardStack = document.getElementById('cardStack');
        if (!cardStack) return;

        let isAnimating = false;

        cardStack.addEventListener('click', (e) => {
            // Find the clicked card (could be the card itself or a child element)
            const clickedCard = e.target.closest('.faq-card');
            if (!clickedCard) return;

            // Only allow clicking the top card (index 0)
            if (clickedCard.getAttribute('data-index') !== '0' || isAnimating) return;

            isAnimating = true;

            // Add shuffling animation to the clicked card
            clickedCard.classList.add('shuffling');

            // After animation completes, reorder the cards
            setTimeout(() => {
                // Remove the clicked card from the DOM and append it to the end
                cardStack.appendChild(clickedCard);

                // Get all cards in their new DOM order
                const allCards = Array.from(cardStack.querySelectorAll('.faq-card'));

                // Update data-index for all cards based on their new position
                allCards.forEach((c, index) => {
                    c.setAttribute('data-index', index);
                });

                // Remove animation class
                clickedCard.classList.remove('shuffling');

                isAnimating = false;

                // Show a floating thought occasionally
                if (Math.random() > 0.7) {
                    this.showFloatingThought("Still looking for that smoking gun evidence? Keep clicking.");
                }
            }, 600);
        });
    }
}

// Initialize chaos when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new ChaosController();
    });
} else {
    new ChaosController();
}

export default ChaosController;
