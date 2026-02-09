/**
 * ============================================
 * APP.JS - Inicialización Principal
 * Simulador de Costos Web 3.0
 * ============================================
 */

const App = {
    currentView: 'landing',
    confettiParticles: [],
    confettiCanvas: null,
    confettiCtx: null,

    /**
     * Initialize application
     */
    init() {
        console.log('🚀 Initializing Web 3.0 Cost Simulator...');

        // Initialize confetti canvas
        this.initConfetti();

        // Hide loading screen after a short delay
        setTimeout(() => {
            this.hideLoading();
        }, 1500);

        // Check for saved project
        this.checkSavedProject();

        // Bind global events
        this.bindEvents();

        // Initialize landing animations
        this.initLandingAnimations();

        console.log('✅ Simulator ready!');
    },

    /**
     * Hide loading screen
     */
    hideLoading() {
        const loadingScreen = document.getElementById('loading-screen');
        const app = document.getElementById('app');

        if (loadingScreen) {
            loadingScreen.classList.add('fade-out');
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
            }, 500);
        }

        if (app) {
            app.classList.remove('hidden');
            app.classList.add('fade-in');
        }
    },

    /**
     * Check for saved project in localStorage
     */
    checkSavedProject() {
        const savedProject = localStorage.getItem('currentProject');

        if (savedProject) {
            try {
                const project = JSON.parse(savedProject);
                if (project.state && !project.state.completed) {
                    // Show option to continue
                    setTimeout(() => {
                        this.showContinuePrompt(project);
                    }, 2000);
                }
            } catch (e) {
                console.error('Error loading saved project:', e);
                localStorage.removeItem('currentProject');
            }
        }
    },

    /**
     * Show prompt to continue saved project
     */
    showContinuePrompt(project) {
        const modal = document.getElementById('modal-container');
        const content = document.getElementById('modal-content');

        content.innerHTML = `
            <div class="modal-header">
                <h3 class="modal-title">💾 Proyecto Guardado</h3>
                <button class="modal-close" id="modal-close-btn">&times;</button>
            </div>
            <div class="modal-body">
                <p>Tienes un proyecto en progreso:</p>
                <div class="saved-project-info glass-card">
                    <h4>${project.state.name}</h4>
                    <p>Sprint ${project.state.sprints.current} de ${project.state.sprints.total}</p>
                    <p>Presupuesto: ${formatCurrency(project.state.budget.total)}</p>
                </div>
                <p>¿Quieres continuar donde lo dejaste?</p>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary" id="modal-new-btn">
                    Nueva Simulación
                </button>
                <button class="btn btn-primary" id="modal-continue-btn">
                    Continuar Proyecto
                </button>
            </div>
        `;

        modal.classList.remove('hidden');

        document.getElementById('modal-close-btn').addEventListener('click', () => {
            modal.classList.add('hidden');
        });

        document.getElementById('modal-new-btn').addEventListener('click', () => {
            modal.classList.add('hidden');
            localStorage.removeItem('currentProject');
        });

        document.getElementById('modal-continue-btn').addEventListener('click', () => {
            modal.classList.add('hidden');
            this.showDashboard(project.state);
        });
    },

    /**
     * Bind global events
     */
    bindEvents() {
        // Start simulation button
        const startBtn = document.getElementById('start-simulation-btn');
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                this.showWizard();
            });
        }

        // Window resize handler for charts
        window.addEventListener('resize', this.debounce(() => {
            if (this.currentView === 'dashboard' && Dashboard.projectState) {
                Charts.redrawAll(Dashboard.projectState);
            }
        }, 250));

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Escape to close modals
            if (e.key === 'Escape') {
                const modal = document.getElementById('modal-container');
                if (!modal.classList.contains('hidden')) {
                    modal.classList.add('hidden');
                }
            }
        });
    },

    /**
     * Initialize landing page animations
     */
    initLandingAnimations() {
        // Animate stat counters
        const statValues = document.querySelectorAll('.stat-value[data-target]');

        const observerOptions = {
            threshold: 0.5
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.dataset.target);
                    this.animateCounter(entry.target, 0, target, 1500);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        statValues.forEach(stat => observer.observe(stat));

        // Floating cards animation
        this.animateFloatingCards();
    },

    /**
     * Animate counter from start to end
     */
    animateCounter(element, start, end, duration) {
        const startTime = performance.now();

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out cubic
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(start + (end - start) * easeProgress);

            element.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        };

        requestAnimationFrame(update);
    },

    /**
     * Animate floating cards
     */
    animateFloatingCards() {
        const cards = document.querySelectorAll('.floating-card');

        cards.forEach((card, index) => {
            const delay = index * 0.2;
            const duration = 3 + Math.random() * 2;

            card.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;
        });
    },

    /**
     * Show landing page
     */
    showLanding() {
        this.currentView = 'landing';

        document.getElementById('landing-page').classList.remove('hidden');
        document.getElementById('wizard-section').classList.add('hidden');
        document.getElementById('dashboard-section').classList.add('hidden');

        // Clear saved project
        localStorage.removeItem('currentProject');
    },

    /**
     * Show wizard
     */
    showWizard() {
        this.currentView = 'wizard';

        document.getElementById('landing-page').classList.add('hidden');
        document.getElementById('wizard-section').classList.remove('hidden');
        document.getElementById('dashboard-section').classList.add('hidden');

        // Initialize wizard
        Wizard.init();
    },

    /**
     * Show dashboard with project state
     */
    showDashboard(projectState) {
        this.currentView = 'dashboard';

        document.getElementById('landing-page').classList.add('hidden');
        document.getElementById('wizard-section').classList.add('hidden');
        document.getElementById('dashboard-section').classList.remove('hidden');

        // Initialize dashboard
        Dashboard.init(projectState);
    },

    /**
     * Show toast notification
     */
    showToast(message, type = 'info', duration = 4000) {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;

        const icon = this.getToastIcon(type);

        toast.innerHTML = `
            <span class="toast-icon">${icon}</span>
            <span class="toast-message">${message}</span>
            <button class="toast-close">&times;</button>
        `;

        container.appendChild(toast);

        // Trigger animation
        setTimeout(() => toast.classList.add('show'), 10);

        // Close button
        toast.querySelector('.toast-close').addEventListener('click', () => {
            this.dismissToast(toast);
        });

        // Auto dismiss
        setTimeout(() => {
            this.dismissToast(toast);
        }, duration);
    },

    /**
     * Dismiss toast
     */
    dismissToast(toast) {
        toast.classList.remove('show');
        toast.classList.add('hide');
        setTimeout(() => toast.remove(), 300);
    },

    /**
     * Get toast icon based on type
     */
    getToastIcon(type) {
        switch (type) {
            case 'success': return '✅';
            case 'error': return '❌';
            case 'warning': return '⚠️';
            case 'info': return 'ℹ️';
            default: return 'ℹ️';
        }
    },

    /**
     * Initialize confetti canvas
     */
    initConfetti() {
        this.confettiCanvas = document.getElementById('confetti-canvas');
        if (this.confettiCanvas) {
            this.confettiCtx = this.confettiCanvas.getContext('2d');
            this.resizeConfettiCanvas();
            window.addEventListener('resize', () => this.resizeConfettiCanvas());
        }
    },

    /**
     * Resize confetti canvas
     */
    resizeConfettiCanvas() {
        if (this.confettiCanvas) {
            this.confettiCanvas.width = window.innerWidth;
            this.confettiCanvas.height = window.innerHeight;
        }
    },

    /**
     * Trigger confetti animation
     */
    triggerConfetti() {
        if (!this.confettiCanvas || !this.confettiCtx) return;

        const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#3b82f6'];
        const particleCount = 150;

        // Create particles
        this.confettiParticles = [];
        for (let i = 0; i < particleCount; i++) {
            this.confettiParticles.push({
                x: window.innerWidth / 2,
                y: window.innerHeight / 2,
                vx: (Math.random() - 0.5) * 20,
                vy: (Math.random() - 0.5) * 20 - 10,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 10 + 5,
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 10
            });
        }

        this.animateConfetti();
    },

    /**
     * Animate confetti particles
     */
    animateConfetti() {
        if (this.confettiParticles.length === 0) return;

        const ctx = this.confettiCtx;
        const canvas = this.confettiCanvas;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        this.confettiParticles = this.confettiParticles.filter(p => {
            // Update position
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.5; // Gravity
            p.rotation += p.rotationSpeed;

            // Draw particle
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation * Math.PI / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size / 2);
            ctx.restore();

            // Remove if off screen
            return p.y < canvas.height + 50;
        });

        if (this.confettiParticles.length > 0) {
            requestAnimationFrame(() => this.animateConfetti());
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    },

    /**
     * Debounce utility function
     */
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    /**
     * Throttle utility function
     */
    throttle(func, limit) {
        let inThrottle;
        return function executedFunction(...args) {
            if (!inThrottle) {
                func(...args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
};

// ============================================
// DOCUMENT READY
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// ============================================
// CSS ADDITIONS (Injected via JS for components)
// ============================================

const additionalStyles = `
    /* Toast Styles */
    .toast-container {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .toast {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 14px 20px;
        background: var(--bg-card);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 12px;
        backdrop-filter: blur(10px);
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        transform: translateX(120%);
        transition: transform 0.3s ease;
        max-width: 400px;
    }

    .toast.show {
        transform: translateX(0);
    }

    .toast.hide {
        transform: translateX(120%);
    }

    .toast-success {
        border-left: 4px solid var(--success);
    }

    .toast-error {
        border-left: 4px solid var(--error);
    }

    .toast-warning {
        border-left: 4px solid var(--warning);
    }

    .toast-info {
        border-left: 4px solid var(--accent-primary);
    }

    .toast-icon {
        font-size: 20px;
    }

    .toast-message {
        flex: 1;
        color: var(--text-primary);
        font-size: 14px;
    }

    .toast-close {
        background: none;
        border: none;
        color: var(--text-secondary);
        font-size: 18px;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    }

    .toast-close:hover {
        color: var(--text-primary);
    }

    /* Modal Enhancements */
    .saved-project-info {
        padding: 15px;
        margin: 15px 0;
        text-align: center;
    }

    .saved-project-info h4 {
        color: var(--accent-primary);
        margin-bottom: 5px;
    }

    .saved-project-info p {
        color: var(--text-secondary);
        font-size: 14px;
        margin: 5px 0;
    }

    /* Export Modal */
    .export-description {
        color: var(--text-secondary);
        margin-bottom: 20px;
    }

    .export-options {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 15px;
    }

    .export-option {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        padding: 25px 15px;
        background: var(--bg-secondary);
        border: 2px solid rgba(255, 255, 255, 0.1);
        border-radius: 12px;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .export-option:hover {
        border-color: var(--accent-primary);
        background: rgba(99, 102, 241, 0.1);
        transform: translateY(-2px);
    }

    .export-icon {
        font-size: 32px;
    }

    .export-name {
        font-weight: 600;
        color: var(--text-primary);
    }

    .export-desc {
        font-size: 12px;
        color: var(--text-secondary);
        text-align: center;
    }

    /* Event Modal */
    .events-container {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }

    .event-item {
        padding: 15px;
        border-radius: 12px;
        border-left: 4px solid;
    }

    .event-item.positive {
        background: rgba(16, 185, 129, 0.1);
        border-color: var(--success);
    }

    .event-item.negative {
        background: rgba(239, 68, 68, 0.1);
        border-color: var(--error);
    }

    .event-item.educational {
        background: rgba(99, 102, 241, 0.1);
        border-color: var(--accent-primary);
    }

    .event-header {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 8px;
    }

    .event-category-icon {
        font-size: 20px;
    }

    .event-title {
        font-weight: 600;
        color: var(--text-primary);
    }

    .event-description {
        color: var(--text-secondary);
        font-size: 14px;
        margin-bottom: 10px;
    }

    .event-impact {
        display: inline-block;
        padding: 5px 12px;
        border-radius: 6px;
        font-weight: 600;
        font-size: 13px;
    }

    .event-impact.positive {
        background: rgba(16, 185, 129, 0.2);
        color: var(--success);
    }

    .event-impact.negative {
        background: rgba(239, 68, 68, 0.2);
        color: var(--error);
    }

    .event-impact.info {
        background: rgba(99, 102, 241, 0.2);
        color: var(--accent-primary);
    }

    /* Achievement Modal */
    .achievement-modal-header {
        text-align: center;
        background: linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%);
    }

    .achievements-unlocked-container {
        text-align: center;
    }

    .achievement-unlocked {
        padding: 20px;
    }

    .achievement-icon-large {
        font-size: 64px;
        margin-bottom: 15px;
    }

    .achievement-points-large {
        display: inline-block;
        padding: 8px 20px;
        background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
        border-radius: 20px;
        font-weight: 600;
        margin-top: 15px;
    }

    /* Completion Modal */
    .completion-modal-header {
        text-align: center;
        background: linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(99, 102, 241, 0.2) 100%);
    }

    .completion-summary {
        text-align: center;
    }

    .summary-hero {
        padding: 30px;
        margin-bottom: 20px;
    }

    .summary-hero .hero-icon {
        font-size: 64px;
        margin-bottom: 10px;
    }

    .summary-hero .hero-text {
        font-size: 18px;
        color: var(--text-primary);
    }

    .summary-stats {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 10px;
        margin-bottom: 20px;
    }

    .summary-stat {
        background: var(--bg-secondary);
        padding: 15px 10px;
        border-radius: 10px;
    }

    .summary-stat .stat-icon {
        display: block;
        font-size: 24px;
        margin-bottom: 5px;
    }

    .summary-stat .stat-value {
        display: block;
        font-size: 20px;
        font-weight: 700;
        color: var(--text-primary);
    }

    .summary-stat .stat-label {
        display: block;
        font-size: 11px;
        color: var(--text-secondary);
    }

    .summary-financial {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .financial-item {
        display: flex;
        justify-content: space-between;
        padding: 12px 15px;
        border-radius: 8px;
    }

    .financial-item.positive {
        background: rgba(16, 185, 129, 0.1);
    }

    .financial-item.positive .value {
        color: var(--success);
    }

    .financial-item.negative {
        background: rgba(239, 68, 68, 0.1);
    }

    .financial-item.negative .value {
        color: var(--error);
    }

    .financial-item .label {
        color: var(--text-secondary);
    }

    .financial-item .value {
        font-weight: 600;
    }

    /* Floating animation */
    @keyframes float {
        0%, 100% {
            transform: translateY(0) rotate(0deg);
        }
        50% {
            transform: translateY(-15px) rotate(3deg);
        }
    }

    /* Confetti canvas */
    .confetti-canvas {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9999;
    }

    /* No events message */
    .no-events {
        text-align: center;
        color: var(--text-secondary);
        padding: 20px;
    }

    /* Responsive adjustments */
    @media (max-width: 768px) {
        .export-options {
            grid-template-columns: 1fr;
        }

        .summary-stats {
            grid-template-columns: repeat(2, 1fr);
        }

        .toast-container {
            left: 20px;
            right: 20px;
        }

        .toast {
            max-width: none;
        }
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);
