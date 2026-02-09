/**
 * ============================================
 * DASHBOARD.JS - Panel Principal
 * Simulador de Costos Web 3.0
 * ============================================
 */

const Dashboard = {
    projectState: null,
    activeTab: 'overview',

    /**
     * Initialize dashboard with project state
     */
    init(projectState) {
        this.projectState = projectState;
        this.bindEvents();
        this.render();
        this.startAnimations();
    },

    /**
     * Bind dashboard events
     */
    bindEvents() {
        // Tab navigation
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tab = e.currentTarget.dataset.tab;
                this.switchTab(tab);
            });
        });

        // Simulate sprint button
        const simulateBtn = document.getElementById('simulate-sprint-btn');
        if (simulateBtn) {
            simulateBtn.addEventListener('click', () => this.simulateSprint());
        }

        // Export button
        const exportBtn = document.getElementById('export-report-btn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => Export.showExportModal());
        }

        // New simulation button
        const newSimBtn = document.getElementById('new-simulation-btn');
        if (newSimBtn) {
            newSimBtn.addEventListener('click', () => {
                if (confirm('¿Iniciar nueva simulación? Se perderá el progreso actual.')) {
                    App.showLanding();
                }
            });
        }
    },

    /**
     * Switch active tab
     */
    switchTab(tabId) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabId);
        });

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.toggle('active', content.id === `tab-${tabId}`);
            content.classList.toggle('hidden', content.id !== `tab-${tabId}`);
        });

        this.activeTab = tabId;

        // Render tab-specific content
        switch (tabId) {
            case 'overview':
                this.renderOverview();
                break;
            case 'sprints':
                this.renderSprints();
                break;
            case 'team':
                this.renderTeam();
                break;
            case 'achievements':
                this.renderAchievements();
                break;
        }
    },

    /**
     * Main render function
     */
    render() {
        this.updateHeader();
        this.renderOverview();
    },

    /**
     * Update dashboard header
     */
    updateHeader() {
        const { name, type, sprints } = this.projectState;
        const projectType = PROJECT_TYPES[type];

        document.getElementById('project-title').textContent = name;
        document.getElementById('project-type-badge').textContent = projectType?.name || type;
        document.getElementById('sprint-current').textContent = sprints.current;
        document.getElementById('sprint-total').textContent = sprints.total;

        // Update simulate button state
        const simulateBtn = document.getElementById('simulate-sprint-btn');
        if (simulateBtn) {
            if (this.projectState.completed) {
                simulateBtn.disabled = true;
                simulateBtn.innerHTML = `
                    <span class="btn-icon">✅</span>
                    <span class="btn-text">Completado</span>
                `;
            } else {
                simulateBtn.disabled = false;
            }
        }
    },

    /**
     * Render overview tab
     */
    renderOverview() {
        const { budget, metrics, breakdown } = this.projectState;

        // Budget section
        document.getElementById('budget-total').textContent = formatCurrency(budget.total);
        document.getElementById('budget-spent').textContent = formatCurrency(budget.spent);
        document.getElementById('budget-remaining').textContent = formatCurrency(budget.remaining);
        document.getElementById('budget-percentage').textContent = `${budget.percentage}%`;

        // Progress bar
        const progressFill = document.getElementById('budget-progress-fill');
        if (progressFill) {
            progressFill.style.width = `${Math.min(budget.percentage, 100)}%`;
            progressFill.classList.remove('warning', 'danger');
            if (budget.percentage > 80) progressFill.classList.add('warning');
            if (budget.percentage > 100) progressFill.classList.add('danger');
        }

        // Metrics
        document.getElementById('days-remaining').textContent = metrics.daysRemaining;
        document.getElementById('burn-rate').textContent = formatCurrency(metrics.burnRate);
        document.getElementById('team-size').textContent = this.projectState.team.length;
        document.getElementById('risk-level').textContent = this.getRiskLabel(metrics.riskLevel);
        document.getElementById('risk-icon').textContent = this.getRiskIcon(metrics.riskLevel);

        // Cost breakdown
        this.renderCostBreakdown();

        // Charts
        setTimeout(() => {
            Charts.redrawAll(this.projectState);
        }, 100);
    },

    /**
     * Render cost breakdown section
     */
    renderCostBreakdown() {
        const container = document.getElementById('cost-breakdown');
        if (!container) return;

        const items = Calculator.getCostBreakdownItems(this.projectState);

        container.innerHTML = items.map(item => `
            <div class="breakdown-item">
                <div class="breakdown-icon" style="background: ${item.color}20; color: ${item.color}">
                    ${item.icon}
                </div>
                <div class="breakdown-info">
                    <span class="breakdown-name">${item.name}</span>
                    <span class="breakdown-value">${formatCurrency(item.value)}</span>
                </div>
                <div class="breakdown-bar">
                    <div class="breakdown-fill" style="width: ${(item.value / this.projectState.budget.total) * 100}%; background: ${item.color}"></div>
                </div>
            </div>
        `).join('');
    },

    /**
     * Render sprints tab
     */
    renderSprints() {
        const container = document.getElementById('sprints-timeline');
        if (!container) return;

        const { sprints, metrics } = this.projectState;

        let html = '<div class="sprints-grid">';

        for (let i = 1; i <= sprints.total; i++) {
            const isCompleted = i <= sprints.current;
            const isCurrent = i === sprints.current + 1;
            const sprintData = sprints.completed.find(s => s.number === i);
            const plannedActivities = sprints.plannedActivities ? sprints.plannedActivities[i] : [];
            const activitiesToShow = isCompleted ? (sprintData ? sprintData.activities : []) : plannedActivities;
            const activitiesTitle = isCompleted ? '📝 Actividades Realizadas' : '📅 Actividades Planificadas';

            html += `
                <div class="sprint-card glass-card ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}">
                    <div class="sprint-header">
                        <span class="sprint-number">Sprint ${i}</span>
                        <span class="sprint-status ${isCompleted ? 'done' : 'pending'}">
                            ${isCompleted ? '✓ Completado' : '○ Pendiente'}
                        </span>
                    </div>
                    ${isCompleted && sprintData ? `
                        <div class="sprint-metrics">
                            <div class="sprint-metric">
                                <span class="metric-label">Costo</span>
                                <span class="metric-value">${formatCurrency(sprintData.cost)}</span>
                            </div>
                            <div class="sprint-metric">
                                <span class="metric-label">Velocity</span>
                                <span class="metric-value">${sprintData.velocity} pts</span>
                            </div>
                        </div>
                        ${sprintData.events && sprintData.events.length > 0 ? `
                            <div class="sprint-events">
                                ${sprintData.events.map(e => `
                                    <span class="event-badge ${e.category}">
                                        ${Events.getCategoryIcon(e.category)}
                                    </span>
                                `).join('')}
                            </div>
                        ` : ''}
                    ` : `
                        <div class="sprint-preview">
                            <span class="preview-text">Duración: ${sprints.duration} semanas</span>
                            <span class="preview-text">Estimado: ${formatCurrency(metrics.burnRate)}</span>
                        </div>
                    `}
                    
                    ${activitiesToShow && activitiesToShow.length > 0 ? `
                        <div class="sprint-activities">
                            <h5 class="activities-title">${activitiesTitle}</h5>
                            <div class="activities-list">
                                ${activitiesToShow.map(act => `
                                    <div class="activity-item ${!isCompleted ? 'planned' : ''}">
                                        <div class="activity-main">
                                            <span class="activity-name">${act.task}</span>
                                            <span class="activity-role">${act.role}</span>
                                        </div>
                                        <div class="activity-meta">
                                            <span>${act.hours}h</span>
                                            <span class="activity-cost">${formatCurrency(act.cost)}</span>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                </div>
            `;
        }

        html += '</div>';

        // Add sprint cost chart
        html += `
            <div class="sprint-chart-container glass-card">
                <h3 class="chart-title">📊 Costo por Sprint</h3>
                <div class="chart-container" style="height: 250px;">
                    <canvas id="sprint-cost-chart"></canvas>
                </div>
            </div>
        `;

        container.innerHTML = html;

        // Draw sprint cost chart
        if (sprints.completed.length > 0) {
            setTimeout(() => {
                Charts.drawSprintCostChart('sprint-cost-chart', {
                    sprints: Array.from({ length: sprints.total }, (_, i) => `S${i + 1}`),
                    costs: Array.from({ length: sprints.total }, (_, i) => {
                        const sprint = sprints.completed.find(s => s.number === i + 1);
                        return sprint ? sprint.cost : metrics.burnRate;
                    }),
                    completedIndex: sprints.current - 1
                });
            }, 100);
        }
    },

    /**
     * Render team tab
     */
    renderTeam() {
        const container = document.getElementById('team-grid');
        if (!container) return;

        const team = this.projectState.team;

        container.innerHTML = team.map(member => `
            <div class="team-member-card glass-card">
                <div class="member-header-row">
                    <div class="member-avatar">
                        ${member.icon}
                    </div>
                    <div class="member-info">
                        <h4 class="member-name">${member.name}</h4>
                        <span class="member-role-badge">${member.dedicationName}</span>
                    </div>
                </div>
                
                <div class="member-stats-grid">
                    <div class="stat-item">
                        <span class="stat-val">${formatCurrency(member.rate)}</span>
                        <span class="stat-lbl">/ hora</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-val">${member.hoursPerSprint}h</span>
                        <span class="stat-lbl">/ sprint</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-val">${formatCurrency(member.costPerSprint)}</span>
                        <span class="stat-lbl">/ sprint</span>
                    </div>
                </div>

                <div class="member-footer">
                    <span class="total-lbl">Costo Total</span>
                    <span class="total-val">${formatCurrency(member.totalCost)}</span>
                </div>
            </div>
        `).join('');
    },

    /**
     * Render achievements tab
     */
    renderAchievements() {
        const container = document.getElementById('achievements-grid');
        if (!container) return;

        const { unlocked, points } = this.projectState.achievements;
        const unlockedIds = unlocked.map(a => a.id);

        // Update total points
        document.getElementById('total-points').textContent = formatNumber(points);

        container.innerHTML = Object.values(ACHIEVEMENTS).map(achievement => {
            const isUnlocked = unlockedIds.includes(achievement.id);
            return `
                <div class="achievement-card ${isUnlocked ? 'unlocked' : 'locked'}">
                    <div class="achievement-icon">
                        ${isUnlocked ? achievement.icon : '🔒'}
                    </div>
                    <div class="achievement-info">
                        <h4 class="achievement-name">${achievement.name}</h4>
                        <p class="achievement-desc">${achievement.description}</p>
                        <span class="achievement-points">+${achievement.points} pts</span>
                    </div>
                </div>
            `;
        }).join('');
    },

    /**
     * Simulate a sprint
     */
    async simulateSprint() {
        if (this.projectState.completed) {
            App.showToast('¡El proyecto ya está completado!', 'info');
            return;
        }

        // Disable button during simulation
        const btn = document.getElementById('simulate-sprint-btn');
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = `
                <span class="btn-icon">⏳</span>
                <span class="btn-text">Simulando...</span>
            `;
        }

        // Simulate sprint
        this.projectState = Calculator.simulateSprint(this.projectState);

        // Save to localStorage
        localStorage.setItem('currentProject', JSON.stringify({
            config: this.projectState.config,
            state: this.projectState,
            updatedAt: new Date().toISOString()
        }));

        // Show events
        const lastSprint = this.projectState.sprints.completed[this.projectState.sprints.completed.length - 1];
        if (lastSprint && lastSprint.events && lastSprint.events.length > 0) {
            await this.showEventsModal(lastSprint.events);
        }

        // Check for new achievements
        const recentAchievements = this.projectState.achievements.unlocked.filter(a => {
            const unlockedTime = new Date(a.unlockedAt).getTime();
            const now = Date.now();
            return now - unlockedTime < 2000; // Unlocked in last 2 seconds
        });

        if (recentAchievements.length > 0) {
            await this.showAchievementsModal(recentAchievements);
        }

        // Update UI
        this.render();
        this.updateHeader();

        // Re-enable button
        if (btn && !this.projectState.completed) {
            btn.disabled = false;
            btn.innerHTML = `
                <span class="btn-icon">⚡</span>
                <span class="btn-text">Simular Sprint</span>
            `;
        }

        // Show completion modal if project is done
        if (this.projectState.completed) {
            await this.showCompletionModal();
        }

        // Trigger confetti for positive outcomes
        if (lastSprint && lastSprint.events.some(e => e.category === 'positive')) {
            App.triggerConfetti();
        }
    },

    /**
     * Show events modal
     */
    showEventsModal(events) {
        return new Promise(resolve => {
            const modal = document.getElementById('modal-container');
            const content = document.getElementById('modal-content');

            const eventsHTML = events.map(event => {
                const displayData = Events.getEventDisplayData(event);
                return `
                    <div class="event-item ${displayData.category}">
                        <div class="event-header">
                            <span class="event-category-icon">${displayData.categoryIcon}</span>
                            <h4 class="event-title">${displayData.title}</h4>
                        </div>
                        <p class="event-description">${displayData.description}</p>
                        <div class="event-impact ${displayData.impactClass}">
                            ${displayData.impactText}
                        </div>
                    </div>
                `;
            }).join('');

            content.innerHTML = `
                <div class="modal-header">
                    <h3 class="modal-title">📊 Sprint ${this.projectState.sprints.current} Completado</h3>
                    <button class="modal-close" id="modal-close-btn">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="events-container">
                        ${eventsHTML || '<p class="no-events">Sin eventos especiales este sprint</p>'}
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-primary" id="modal-continue-btn">
                        Continuar
                    </button>
                </div>
            `;

            modal.classList.remove('hidden');

            const closeModal = () => {
                modal.classList.add('hidden');
                resolve();
            };

            document.getElementById('modal-close-btn').addEventListener('click', closeModal);
            document.getElementById('modal-continue-btn').addEventListener('click', closeModal);
            modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
        });
    },

    /**
     * Show achievements modal
     */
    showAchievementsModal(achievements) {
        return new Promise(resolve => {
            const modal = document.getElementById('modal-container');
            const content = document.getElementById('modal-content');

            const achievementsHTML = achievements.map(a => `
                <div class="achievement-unlocked">
                    <div class="achievement-icon-large">${a.icon}</div>
                    <h4 class="achievement-name">${a.name}</h4>
                    <p class="achievement-desc">${a.description}</p>
                    <span class="achievement-points-large">+${a.points} puntos</span>
                </div>
            `).join('');

            content.innerHTML = `
                <div class="modal-header achievement-modal-header">
                    <h3 class="modal-title">🎉 ¡Logro Desbloqueado!</h3>
                </div>
                <div class="modal-body">
                    <div class="achievements-unlocked-container">
                        ${achievementsHTML}
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-primary" id="modal-continue-btn">
                        ¡Genial!
                    </button>
                </div>
            `;

            modal.classList.remove('hidden');
            App.triggerConfetti();

            const closeModal = () => {
                modal.classList.add('hidden');
                resolve();
            };

            document.getElementById('modal-continue-btn').addEventListener('click', closeModal);
        });
    },

    /**
     * Show project completion modal
     */
    showCompletionModal() {
        return new Promise(resolve => {
            const modal = document.getElementById('modal-container');
            const content = document.getElementById('modal-content');
            const summary = Events.generateCompletionSummary(this.projectState);

            content.innerHTML = `
                <div class="modal-header completion-modal-header">
                    <h3 class="modal-title">🎊 ¡Proyecto Completado!</h3>
                </div>
                <div class="modal-body">
                    <div class="completion-summary">
                        <div class="summary-hero">
                            <div class="hero-icon">${summary.budgetStatus === 'under' ? '🏆' : '📊'}</div>
                            <h4 class="hero-text">
                                ${summary.budgetStatus === 'under'
                    ? `¡Excelente! Ahorraste ${formatCurrency(summary.budgetDifference)}`
                    : `Presupuesto excedido por ${formatCurrency(summary.budgetDifference)}`
                }
                            </h4>
                        </div>
                        <div class="summary-stats">
                            <div class="summary-stat">
                                <span class="stat-icon">📊</span>
                                <span class="stat-value">${summary.totalEvents}</span>
                                <span class="stat-label">Eventos Totales</span>
                            </div>
                            <div class="summary-stat">
                                <span class="stat-icon">✅</span>
                                <span class="stat-value">${summary.positiveEvents}</span>
                                <span class="stat-label">Positivos</span>
                            </div>
                            <div class="summary-stat">
                                <span class="stat-icon">⚠️</span>
                                <span class="stat-value">${summary.negativeEvents}</span>
                                <span class="stat-label">Negativos</span>
                            </div>
                            <div class="summary-stat">
                                <span class="stat-icon">🏆</span>
                                <span class="stat-value">${summary.achievementsUnlocked}</span>
                                <span class="stat-label">Logros</span>
                            </div>
                            <div class="summary-stat">
                                <span class="stat-icon">⭐</span>
                                <span class="stat-value">${formatNumber(summary.totalPoints)}</span>
                                <span class="stat-label">Puntos</span>
                            </div>
                        </div>
                        <div class="summary-financial">
                            <div class="financial-item positive">
                                <span class="label">Ahorros por eventos positivos</span>
                                <span class="value">-${formatCurrency(summary.totalSavings)}</span>
                            </div>
                            <div class="financial-item negative">
                                <span class="label">Costos por imprevistos</span>
                                <span class="value">+${formatCurrency(summary.totalUnexpectedCosts)}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" id="modal-export-btn">
                        📥 Exportar Reporte
                    </button>
                    <button class="btn btn-primary" id="modal-new-btn">
                        🔄 Nueva Simulación
                    </button>
                </div>
            `;

            modal.classList.remove('hidden');
            App.triggerConfetti();

            document.getElementById('modal-export-btn').addEventListener('click', () => {
                modal.classList.add('hidden');
                Export.showExportModal();
                resolve();
            });

            document.getElementById('modal-new-btn').addEventListener('click', () => {
                modal.classList.add('hidden');
                App.showLanding();
                resolve();
            });
        });
    },

    /**
     * Get risk level label
     */
    getRiskLabel(level) {
        switch (level) {
            case 'low': return 'Bajo';
            case 'medium': return 'Medio';
            case 'high': return 'Alto';
            default: return 'Bajo';
        }
    },

    /**
     * Get risk level icon
     */
    getRiskIcon(level) {
        switch (level) {
            case 'low': return '🟢';
            case 'medium': return '🟡';
            case 'high': return '🔴';
            default: return '🟢';
        }
    },

    /**
     * Start dashboard animations
     */
    startAnimations() {
        // Animate budget total
        const budgetEl = document.getElementById('budget-total');
        if (budgetEl) {
            Charts.animateValue(budgetEl, 0, this.projectState.budget.total, 1000, formatCurrency);
        }

        // Animate metrics
        const metricsToAnimate = [
            { id: 'days-remaining', value: this.projectState.metrics.daysRemaining, formatter: v => Math.round(v) },
            { id: 'burn-rate', value: this.projectState.metrics.burnRate, formatter: formatCurrency },
            { id: 'team-size', value: this.projectState.team.length, formatter: v => Math.round(v) }
        ];

        metricsToAnimate.forEach((metric, index) => {
            const el = document.getElementById(metric.id);
            if (el) {
                setTimeout(() => {
                    Charts.animateValue(el, 0, metric.value, 800, metric.formatter);
                }, 200 + index * 100);
            }
        });
    }
};
