// Labubu's Personal Defense Widget
class LabubuDefenseWidget extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.clickCount = 0;
        this.render();
    }

    connectedCallback() {
        this.setupInteractions();
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    position: fixed;
                    bottom: 20px;
                    left: 20px;
                    z-index: 9999;
                }

                .defense-widget {
                    background: linear-gradient(135deg, #ff69b4, #8b5cf6);
                    color: white;
                    padding: 16px;
                    border-radius: 16px;
                    box-shadow: 0 10px 30px rgba(255, 105, 180, 0.4);
                    max-width: 280px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    animation: float 3s ease-in-out infinite;
                }

                .defense-widget:hover {
                    transform: scale(1.05) rotate(2deg);
                    box-shadow: 0 15px 40px rgba(139, 92, 246, 0.6);
                }

                .widget-header {
                    font-size: 18px;
                    font-weight: bold;
                    margin-bottom: 8px;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .widget-icon {
                    font-size: 24px;
                    animation: spin 4s linear infinite;
                }

                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }

                .widget-message {
                    font-size: 14px;
                    line-height: 1.4;
                    margin-top: 8px;
                }

                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                }

                .close-btn {
                    position: absolute;
                    top: 8px;
                    right: 8px;
                    background: rgba(255, 255, 255, 0.2);
                    border: none;
                    color: white;
                    width: 24px;
                    height: 24px;
                    border-radius: 50%;
                    cursor: pointer;
                    font-size: 16px;
                    line-height: 1;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .close-btn:hover {
                    background: rgba(255, 255, 255, 0.4);
                }

                .hidden {
                    display: none;
                }
            </style>
            <div class="defense-widget" id="widget">
                <button class="close-btn" id="closeBtn">×</button>
                <div class="widget-header">
                    <span class="widget-icon">😈</span>
                    <span>Labubu here!</span>
                </div>
                <div class="widget-message" id="message">
                    Click me for random defense facts!
                </div>
            </div>
        `;
    }

    setupInteractions() {
        const widget = this.shadowRoot.getElementById('widget');
        const message = this.shadowRoot.getElementById('message');
        const closeBtn = this.shadowRoot.getElementById('closeBtn');

        const defenseMessages = [
            "Pazuzu protected children. I'm a toy. Your megachurch pastor has 47 NDAs. See the difference?",
            "I've never lobbied to restrict anyone's rights. Can your politicians say the same?",
            "Satan represents hierarchy and punishment. Sounds more like your political party than a plush toy.",
            "I'm fabric and stuffing. The real evil? Check the Epstein flight logs.",
            "My teeth are part of my design. Your moral outrage is part of your control complex.",
            "Pazuzu defended the vulnerable. I represent creative freedom. Both get demonized by authoritarians.",
            "If I'm satanic, why do all the actual fascists hate me?",
            "The only thing I possess is shelf space. Unlike evangelicals and political power.",
            "I inspire art. Your side bans books and defunds arts education.",
            "My worst crime? Being popular with people who think for themselves."
        ];

        widget.addEventListener('click', (e) => {
            if (e.target === closeBtn) return;

            this.clickCount++;
            const randomMessage = defenseMessages[Math.floor(Math.random() * defenseMessages.length)];
            message.textContent = randomMessage;

            // Add a bounce animation
            widget.style.animation = 'none';
            setTimeout(() => {
                widget.style.animation = 'float 3s ease-in-out infinite';
            }, 10);

            // Change gradient on click
            const gradients = [
                'linear-gradient(135deg, #ff69b4, #8b5cf6)',
                'linear-gradient(135deg, #8b5cf6, #3b82f6)',
                'linear-gradient(135deg, #3b82f6, #10b981)',
                'linear-gradient(135deg, #10b981, #f59e0b)',
                'linear-gradient(135deg, #f59e0b, #ff69b4)'
            ];
            widget.style.background = gradients[this.clickCount % gradients.length];
        });

        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();

            // Don't actually close, just be cheeky
            if (this.clickCount < 3) {
                message.textContent = "You can't silence critique that easily. This is what free speech actually looks like.";
                widget.style.animation = 'none';
                setTimeout(() => {
                    widget.style.animation = 'float 3s ease-in-out infinite';
                }, 10);
                this.clickCount++;
            } else {
                message.textContent = "Fine, minimizing...";
                setTimeout(() => {
                    widget.style.transform = 'scale(0.5)';
                    widget.style.opacity = '0.3';
                }, 500);

                setTimeout(() => {
                    widget.style.transform = 'scale(1)';
                    widget.style.opacity = '1';
                    message.textContent = "Nah, I'm good here.";
                }, 3000);
            }
        });
    }
}

customElements.define('labubu-defense-widget', LabubuDefenseWidget);

// Auto-add the widget to the page
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        const widget = document.createElement('labubu-defense-widget');
        document.body.appendChild(widget);
    });
} else {
    const widget = document.createElement('labubu-defense-widget');
    document.body.appendChild(widget);
}