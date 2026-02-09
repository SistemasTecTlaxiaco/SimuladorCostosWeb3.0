/**
 * ============================================
 * WIZARD.JS - Setup Interactivo (6 Pasos)
 * Simulador de Costos Web 3.0
 * ============================================
 */

const Wizard = {
    currentStep: 1,
    totalSteps: 6,
    config: {
        projectType: null,
        projectName: '',
        scope: null,
        team: {},
        sprints: {
            duration: 2,
            total: 8,
            workDays: 5,
            hoursPerDay: 8
        },
        infrastructure: {
            nodes: null,
            storage: null,
            blockchain: 'ethereum',
            contracts: 3,
            audit: null
        },
        extras: {
            tools: {},
            marketing: {},
            contingency: 0.15
        }
    },

    /**
     * Initialize wizard
     */
    init() {
        this.renderStep(1);
        this.bindEvents();
        this.updateProgressBar();
    },

    /**
     * Bind navigation events
     */
    bindEvents() {
        const nextBtn = document.getElementById('wizard-next-btn');
        const prevBtn = document.getElementById('wizard-prev-btn');

        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextStep());
        }
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.prevStep());
        }
    },

    /**
     * Go to next step
     */
    nextStep() {
        if (!this.validateStep(this.currentStep)) {
            return;
        }

        if (this.currentStep < this.totalSteps) {
            this.currentStep++;
            this.renderStep(this.currentStep);
            this.updateNavigation();
            this.updateProgressBar();
        } else {
            // Complete wizard
            this.completeWizard();
        }
    },

    /**
     * Go to previous step
     */
    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.renderStep(this.currentStep);
            this.updateNavigation();
            this.updateProgressBar();
        }
    },

    /**
     * Update navigation buttons
     */
    updateNavigation() {
        const nextBtn = document.getElementById('wizard-next-btn');
        const prevBtn = document.getElementById('wizard-prev-btn');

        if (prevBtn) {
            prevBtn.classList.toggle('hidden', this.currentStep === 1);
        }

        if (nextBtn) {
            const btnText = nextBtn.querySelector('.btn-text');
            if (this.currentStep === this.totalSteps) {
                btnText.textContent = 'Comenzar Simulación';
            } else {
                btnText.textContent = 'Siguiente';
            }
        }
    },

    /**
     * Update progress bar
     */
    updateProgressBar() {
        const progressFill = document.getElementById('wizard-progress-fill');
        const steps = document.querySelectorAll('.progress-step');

        const progress = ((this.currentStep - 1) / (this.totalSteps - 1)) * 100;
        if (progressFill) {
            progressFill.style.width = `${progress}%`;
        }

        steps.forEach((step, index) => {
            const stepNum = index + 1;
            step.classList.remove('active', 'completed');
            if (stepNum === this.currentStep) {
                step.classList.add('active');
            } else if (stepNum < this.currentStep) {
                step.classList.add('completed');
            }
        });
    },

    /**
     * Validate current step
     */
    validateStep(step) {
        switch (step) {
            case 1:
                if (!this.config.projectType) {
                    App.showToast('Selecciona un tipo de proyecto', 'warning');
                    return false;
                }
                break;
            case 2:
                if (!this.config.scope) {
                    App.showToast('Selecciona el alcance del proyecto', 'warning');
                    return false;
                }
                break;
            case 3:
                const requiredRoles = Object.values(TEAM_ROLES).filter(r => r.required);
                const hasRequired = requiredRoles.every(role => this.config.team[role.id]);
                if (!hasRequired) {
                    App.showToast('Selecciona al menos los roles requeridos', 'warning');
                    return false;
                }
                break;
            case 4:
                if (!this.config.sprints.total || this.config.sprints.total < 2) {
                    App.showToast('Configura al menos 2 sprints', 'warning');
                    return false;
                }
                break;
            case 5:
                // Infrastructure is optional
                break;
            case 6:
                // Extras are optional
                break;
        }
        return true;
    },

    /**
     * Render step content
     */
    renderStep(step) {
        const container = document.getElementById('wizard-content');
        if (!container) return;

        container.innerHTML = '';
        container.classList.add('fade-in');

        switch (step) {
            case 1:
                this.renderProjectTypeStep(container);
                break;
            case 2:
                this.renderScopeStep(container);
                break;
            case 3:
                this.renderTeamStep(container);
                break;
            case 4:
                this.renderSprintsStep(container);
                break;
            case 5:
                this.renderInfrastructureStep(container);
                break;
            case 6:
                this.renderExtrasStep(container);
                break;
        }

        // Remove animation class after animation completes
        setTimeout(() => container.classList.remove('fade-in'), 300);
    },

    /**
     * Step 1: Project Type Selection
     */
    renderProjectTypeStep(container) {
        const html = `
            <div class="wizard-step">
                <div class="step-header">
                    <h2 class="step-title">
                        <span class="step-icon">🔷</span>
                        Tipo de Proyecto Web 3.0
                    </h2>
                    <p class="step-description">Selecciona el tipo de proyecto que vas a desarrollar</p>
                </div>
                <div class="project-name-input">
                    <label for="project-name">Nombre del Proyecto</label>
                    <input type="text" id="project-name" placeholder="Mi Proyecto DeFi" 
                           value="${this.config.projectName}" maxlength="50">
                </div>
                <div class="project-types-grid">
                    ${Object.values(PROJECT_TYPES).map(type => `
                        <div class="project-type-card ${this.config.projectType === type.id ? 'selected' : ''}" 
                             data-type="${type.id}">
                            <div class="card-icon">${type.icon}</div>
                            <h3 class="card-title">${type.name}</h3>
                            <p class="card-description">${type.description}</p>
                            <div class="card-meta">
                                <span class="meta-item">
                                    <span class="meta-icon">⚡</span>
                                    ${type.complexity}
                                </span>
                                <span class="meta-item">
                                    <span class="meta-icon">📅</span>
                                    ~${type.baseMonths} meses
                                </span>
                            </div>
                            <div class="card-features">
                                ${type.features.slice(0, 2).map(f => `<span class="feature-tag">${f}</span>`).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        container.innerHTML = html;

        // Bind events
        const nameInput = document.getElementById('project-name');
        if (nameInput) {
            nameInput.addEventListener('input', (e) => {
                this.config.projectName = e.target.value;
            });
        }

        container.querySelectorAll('.project-type-card').forEach(card => {
            card.addEventListener('click', () => {
                container.querySelectorAll('.project-type-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.config.projectType = card.dataset.type;
            });
        });
    },

    /**
     * Step 2: Project Scope
     */
    renderScopeStep(container) {
        const html = `
            <div class="wizard-step">
                <div class="step-header">
                    <h2 class="step-title">
                        <span class="step-icon">📦</span>
                        Alcance del Proyecto
                    </h2>
                    <p class="step-description">Define el nivel de complejidad y duración</p>
                </div>
                <div class="scope-cards">
                    ${Object.values(PROJECT_SCOPES).map(scope => `
                        <div class="scope-card ${this.config.scope === scope.id ? 'selected' : ''}" 
                             data-scope="${scope.id}">
                            <div class="scope-icon">${scope.icon}</div>
                            <h3 class="scope-title">${scope.name}</h3>
                            <p class="scope-duration">${scope.months} meses</p>
                            <p class="scope-description">${scope.description}</p>
                            <ul class="scope-features">
                                ${scope.features.map(f => `<li>${f}</li>`).join('')}
                            </ul>
                            <div class="scope-sprints">
                                <span class="sprints-range">${scope.sprintRange.min}-${scope.sprintRange.max} sprints</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        container.innerHTML = html;

        container.querySelectorAll('.scope-card').forEach(card => {
            card.addEventListener('click', () => {
                container.querySelectorAll('.scope-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.config.scope = card.dataset.scope;

                // Update sprint range based on scope
                const scope = PROJECT_SCOPES[this.config.scope];
                if (scope) {
                    this.config.sprints.total = Math.floor((scope.sprintRange.min + scope.sprintRange.max) / 2);
                }
            });
        });
    },

    /**
     * Step 3: Team Building
     */
    renderTeamStep(container) {
        const html = `
            <div class="wizard-step">
                <div class="step-header">
                    <h2 class="step-title">
                        <span class="step-icon">👥</span>
                        Construcción del Equipo
                    </h2>
                    <p class="step-description">Selecciona los roles y configura tarifas</p>
                </div>
                <div class="team-summary-bar glass-card">
                    <div class="summary-item">
                        <span class="summary-label">Equipo</span>
                        <span class="summary-value" id="team-count">0</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">Costo/Sprint</span>
                        <span class="summary-value" id="team-cost-sprint">$0</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">Costo Total</span>
                        <span class="summary-value" id="team-cost-total">$0</span>
                    </div>
                </div>
                <div class="team-roles-grid">
                    ${Object.values(TEAM_ROLES).map(role => `
                        <div class="team-role-card ${this.config.team[role.id] ? 'selected' : ''} ${role.required ? 'required' : ''}" 
                             data-role="${role.id}">
                            <div class="role-header">
                                <div class="role-check">
                                    <input type="checkbox" id="role-${role.id}" 
                                           ${this.config.team[role.id] ? 'checked' : ''}
                                           ${role.required ? 'checked disabled' : ''}>
                                </div>
                                <div class="role-icon">${role.icon}</div>
                                <div class="role-info">
                                    <h4 class="role-name">${role.name}</h4>
                                    <span class="role-rate-range">$${role.rateRange.min}-${role.rateRange.max}/hr</span>
                                </div>
                                ${role.required ? '<span class="badge badge-required">Requerido</span>' : ''}
                                ${role.recommended ? '<span class="badge badge-recommended">Recomendado</span>' : ''}
                            </div>
                            <p class="role-description">${role.description}</p>
                            <div class="role-config ${this.config.team[role.id] || role.required ? '' : 'hidden'}">
                                <div class="config-item">
                                    <label>Tarifa/hora: <span class="rate-value">$${this.config.team[role.id]?.rate || role.defaultRate}</span></label>
                                    <input type="range" class="rate-slider" 
                                           min="${role.rateRange.min}" max="${role.rateRange.max}" 
                                           value="${this.config.team[role.id]?.rate || role.defaultRate}"
                                           data-role="${role.id}">
                                </div>
                                <div class="config-item">
                                    <label>Dedicación</label>
                                    <select class="dedication-select" data-role="${role.id}">
                                        ${Object.values(DEDICATION_TYPES).map(ded => `
                                            <option value="${ded.id}" 
                                                ${(this.config.team[role.id]?.dedication || 'fulltime') === ded.id ? 'selected' : ''}>
                                                ${ded.name} (${ded.hoursPerWeek}h/sem)
                                            </option>
                                        `).join('')}
                                    </select>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        container.innerHTML = html;

        // Initialize required roles
        Object.values(TEAM_ROLES).filter(r => r.required).forEach(role => {
            if (!this.config.team[role.id]) {
                this.config.team[role.id] = {
                    rate: role.defaultRate,
                    dedication: 'fulltime'
                };
            }
        });

        // Bind events
        container.querySelectorAll('.team-role-card').forEach(card => {
            const roleId = card.dataset.role;
            const role = TEAM_ROLES[roleId];
            const checkbox = card.querySelector('input[type="checkbox"]');
            const configDiv = card.querySelector('.role-config');

            if (!role.required) {
                card.addEventListener('click', (e) => {
                    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;

                    checkbox.checked = !checkbox.checked;
                    card.classList.toggle('selected', checkbox.checked);
                    configDiv.classList.toggle('hidden', !checkbox.checked);

                    if (checkbox.checked) {
                        this.config.team[roleId] = {
                            rate: role.defaultRate,
                            dedication: 'fulltime'
                        };
                    } else {
                        delete this.config.team[roleId];
                    }

                    this.updateTeamSummary();
                });
            }
        });

        container.querySelectorAll('.rate-slider').forEach(slider => {
            slider.addEventListener('input', (e) => {
                const roleId = e.target.dataset.role;
                const value = parseInt(e.target.value);
                const label = e.target.parentElement.querySelector('.rate-value');
                label.textContent = `$${value}`;

                if (this.config.team[roleId]) {
                    this.config.team[roleId].rate = value;
                }
                this.updateTeamSummary();
            });
        });

        container.querySelectorAll('.dedication-select').forEach(select => {
            select.addEventListener('change', (e) => {
                const roleId = e.target.dataset.role;
                if (this.config.team[roleId]) {
                    this.config.team[roleId].dedication = e.target.value;
                }
                this.updateTeamSummary();
            });
        });

        this.updateTeamSummary();
    },

    /**
     * Update team summary
     */
    updateTeamSummary() {
        const teamCount = Object.keys(this.config.team).length;
        const hoursPerSprint = this.config.sprints.duration * this.config.sprints.workDays * this.config.sprints.hoursPerDay;

        let costPerSprint = 0;
        Object.entries(this.config.team).forEach(([roleId, config]) => {
            const dedication = DEDICATION_TYPES[config.dedication];
            const hoursForRole = hoursPerSprint * dedication.multiplier;
            costPerSprint += config.rate * hoursForRole;
        });

        const totalCost = costPerSprint * this.config.sprints.total;

        document.getElementById('team-count').textContent = teamCount;
        document.getElementById('team-cost-sprint').textContent = formatCurrency(costPerSprint);
        document.getElementById('team-cost-total').textContent = formatCurrency(totalCost);
    },

    /**
     * Step 4: Sprint Configuration
     */
    renderSprintsStep(container) {
        const scope = PROJECT_SCOPES[this.config.scope] || PROJECT_SCOPES.full;

        const html = `
            <div class="wizard-step">
                <div class="step-header">
                    <h2 class="step-title">
                        <span class="step-icon">🏃</span>
                        Configuración de Sprints
                    </h2>
                    <p class="step-description">Define la estructura temporal del proyecto</p>
                </div>
                <div class="sprint-config-grid">
                    <div class="config-card glas
                    s-card">
                        <h4 class="config-title">⏱️ Duración del Sprint</h4>
                        <div class="config-options">
                            ${SPRINT_CONFIG.durations.map(d => `
                                <button class="config-option ${this.config.sprints.duration === d.weeks ? 'selected' : ''} 
                                        ${d.recommended ? 'recommended' : ''}"
                                        data-config="duration" data-value="${d.weeks}">
                                    ${d.name}
                                    ${d.recommended ? '<span class="rec-badge">✓</span>' : ''}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                    <div class="config-card glass-card">
                        <h4 class="config-title">📅 Número de Sprints</h4>
                        <div class="sprint-slider-container">
                            <input type="range" id="sprint-count" 
                                   min="${scope.sprintRange.min}" max="${scope.sprintRange.max}" 
                                   value="${this.config.sprints.total}">
                            <div class="slider-labels">
                                <span>${scope.sprintRange.min}</span>
                                <span class="current-value" id="sprint-count-value">${this.config.sprints.total}</span>
                                <span>${scope.sprintRange.max}</span>
                            </div>
                        </div>
                    </div>
                    <div class="config-card glass-card">
                        <h4 class="config-title">📆 Días Laborables</h4>
                        <div class="config-options">
                            ${SPRINT_CONFIG.workDays.map(d => `
                                <button class="config-option ${this.config.sprints.workDays === d.days ? 'selected' : ''}"
                                        data-config="workDays" data-value="${d.days}">
                                    ${d.name}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                    <div class="config-card glass-card">
                        <h4 class="config-title">🕐 Horas por Día</h4>
                        <div class="config-options">
                            ${SPRINT_CONFIG.hoursPerDay.map(h => `
                                <button class="config-option ${this.config.sprints.hoursPerDay === h.hours ? 'selected' : ''}"
                                        data-config="hoursPerDay" data-value="${h.hours}">
                                    ${h.name}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                </div>
                <div class="timeline-preview glass-card">
                    <h4 class="timeline-title">📊 Vista Previa del Timeline</h4>
                    <div class="timeline-info">
                        <div class="timeline-stat">
                            <span class="stat-value" id="total-weeks">0</span>
                            <span class="stat-label">Semanas</span>
                        </div>
                        <div class="timeline-stat">
                            <span class="stat-value" id="total-months">0</span>
                            <span class="stat-label">Meses</span>
                        </div>
                        <div class="timeline-stat">
                            <span class="stat-value" id="total-hours">0</span>
                            <span class="stat-label">Horas</span>
                        </div>
                    </div>
                    <div class="timeline-visual" id="timeline-visual"></div>
                </div>
            </div>
        `;

        container.innerHTML = html;

        // Bind events
        container.querySelectorAll('.config-option').forEach(btn => {
            btn.addEventListener('click', () => {
                const config = btn.dataset.config;
                const value = parseInt(btn.dataset.value);

                btn.parentElement.querySelectorAll('.config-option').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');

                this.config.sprints[config] = value;
                this.updateTimelinePreview();
                this.updateTeamSummary();
            });
        });

        const sprintSlider = document.getElementById('sprint-count');
        if (sprintSlider) {
            sprintSlider.addEventListener('input', (e) => {
                this.config.sprints.total = parseInt(e.target.value);
                document.getElementById('sprint-count-value').textContent = this.config.sprints.total;
                this.updateTimelinePreview();
                this.updateTeamSummary();
            });
        }

        this.updateTimelinePreview();
    },

    /**
     * Update timeline preview
     */
    updateTimelinePreview() {
        const { duration, total, workDays, hoursPerDay } = this.config.sprints;
        const totalWeeks = duration * total;
        const totalMonths = (totalWeeks / 4).toFixed(1);
        const totalHours = total * duration * workDays * hoursPerDay;

        document.getElementById('total-weeks').textContent = totalWeeks;
        document.getElementById('total-months').textContent = totalMonths;
        document.getElementById('total-hours').textContent = formatNumber(totalHours);

        // Visual timeline
        const visual = document.getElementById('timeline-visual');
        if (visual) {
            let html = '<div class="timeline-sprints">';
            for (let i = 1; i <= Math.min(total, 12); i++) {
                html += `<div class="timeline-sprint">S${i}</div>`;
            }
            if (total > 12) {
                html += `<div class="timeline-sprint more">+${total - 12}</div>`;
            }
            html += '</div>';
            visual.innerHTML = html;
        }
    },

    /**
     * Step 5: Infrastructure
     */
    renderInfrastructureStep(container) {
        const html = `
            <div class="wizard-step">
                <div class="step-header">
                    <h2 class="step-title">
                        <span class="step-icon">🔗</span>
                        Infraestructura Web 3.0
                    </h2>
                    <p class="step-description">Configura servicios blockchain y almacenamiento</p>
                </div>
                <div class="infra-summary glass-card">
                    <span class="summary-label">Costo Mensual Infra:</span>
                    <span class="summary-value" id="infra-monthly-cost">$0</span>
                    <span class="summary-label">Deploy (Gas):</span>
                    <span class="summary-value" id="infra-gas-cost">$0</span>
                </div>
                <div class="infra-sections">
                    <!-- Blockchain Nodes -->
                    <div class="infra-section glass-card">
                        <h4 class="section-title">${INFRASTRUCTURE.nodes.icon} ${INFRASTRUCTURE.nodes.title}</h4>
                        <div class="infra-options">
                            ${Object.entries(INFRASTRUCTURE.nodes.options).map(([key, opt]) => `
                                <label class="radio-card ${this.config.infrastructure.nodes === key ? 'selected' : ''}">
                                    <input type="radio" name="nodes" value="${key}" 
                                           ${this.config.infrastructure.nodes === key ? 'checked' : ''}>
                                    <span class="radio-content">
                                        <span class="radio-name">${opt.name}</span>
                                        <span class="radio-price">${opt.price === 0 ? 'Free' : '$' + opt.price + '/mes'}</span>
                                    </span>
                                </label>
                            `).join('')}
                        </div>
                    </div>
                    <!-- Storage -->
                    <div class="infra-section glass-card">
                        <h4 class="section-title">${INFRASTRUCTURE.storage.icon} ${INFRASTRUCTURE.storage.title}</h4>
                        <div class="infra-options">
                            ${Object.entries(INFRASTRUCTURE.storage.options).map(([key, opt]) => `
                                <label class="radio-card ${this.config.infrastructure.storage === key ? 'selected' : ''}">
                                    <input type="radio" name="storage" value="${key}" 
                                           ${this.config.infrastructure.storage === key ? 'checked' : ''}>
                                    <span class="radio-content">
                                        <span class="radio-name">${opt.name}</span>
                                        <span class="radio-price">${opt.price === 0 ? 'Free' : '$' + opt.price + (opt.perGB ? '/GB' : '/mes')}</span>
                                    </span>
                                </label>
                            `).join('')}
                        </div>
                    </div>
                    <!-- Gas Fees -->
                    <div class="infra-section glass-card">
                        <h4 class="section-title">${INFRASTRUCTURE.gas.icon} ${INFRASTRUCTURE.gas.title}</h4>
                        <div class="gas-config">
                            <div class="config-row">
                                <label>Blockchain:</label>
                                <select id="blockchain-select">
                                    ${Object.entries(INFRASTRUCTURE.gas.options).map(([key, opt]) => `
                                        <option value="${key}" ${this.config.infrastructure.blockchain === key ? 'selected' : ''}>
                                            ${opt.name} ($${opt.min}-$${opt.max})
                                        </option>
                                    `).join('')}
                                </select>
                            </div>
                            <div class="config-row">
                                <label>Número de Contratos:</label>
                                <input type="number" id="contracts-count" min="1" max="20" 
                                       value="${this.config.infrastructure.contracts}">
                            </div>
                        </div>
                    </div>
                    <!-- Audits -->
                    <div class="infra-section glass-card">
                        <h4 class="section-title">${INFRASTRUCTURE.audits.icon} ${INFRASTRUCTURE.audits.title}</h4>
                        <div class="infra-options">
                            ${Object.entries(INFRASTRUCTURE.audits.options).map(([key, opt]) => `
                                <label class="radio-card ${this.config.infrastructure.audit === key ? 'selected' : ''}">
                                    <input type="radio" name="audit" value="${key}" 
                                           ${this.config.infrastructure.audit === key ? 'checked' : ''}>
                                    <span class="radio-content">
                                        <span class="radio-name">${opt.name}</span>
                                        <span class="radio-price">${opt.price === 0 ? 'Free' : '$' + (opt.min ? opt.min + '-$' + opt.max : opt.price)}</span>
                                        <span class="radio-desc">${opt.description}</span>
                                    </span>
                                </label>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;

        container.innerHTML = html;

        // Bind events
        container.querySelectorAll('input[type="radio"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                const name = e.target.name;
                const value = e.target.value;

                container.querySelectorAll(`input[name="${name}"]`).forEach(r => {
                    r.closest('.radio-card').classList.toggle('selected', r.checked);
                });

                this.config.infrastructure[name === 'nodes' ? 'nodes' : name] = value;
                this.updateInfraCost();
            });
        });

        document.getElementById('blockchain-select')?.addEventListener('change', (e) => {
            this.config.infrastructure.blockchain = e.target.value;
            this.updateInfraCost();
        });

        document.getElementById('contracts-count')?.addEventListener('input', (e) => {
            this.config.infrastructure.contracts = parseInt(e.target.value) || 1;
            this.updateInfraCost();
        });

        this.updateInfraCost();
    },

    /**
     * Update infrastructure cost
     */
    updateInfraCost() {
        let monthlyCost = 0;

        // Nodes
        if (this.config.infrastructure.nodes) {
            const node = INFRASTRUCTURE.nodes.options[this.config.infrastructure.nodes];
            monthlyCost += node?.price || 0;
        }

        // Storage
        if (this.config.infrastructure.storage) {
            const storage = INFRASTRUCTURE.storage.options[this.config.infrastructure.storage];
            monthlyCost += storage?.price || 0;
        }

        // Gas
        let gasCost = 0;
        const blockchain = INFRASTRUCTURE.gas.options[this.config.infrastructure.blockchain];
        if (blockchain) {
            const avgGas = (blockchain.min + blockchain.max) / 2;
            gasCost = avgGas * this.config.infrastructure.contracts;
        }

        document.getElementById('infra-monthly-cost').textContent = formatCurrency(monthlyCost);
        document.getElementById('infra-gas-cost').textContent = formatCurrency(gasCost);
    },

    /**
     * Step 6: Additional Costs
     */
    renderExtrasStep(container) {
        const html = `
            <div class="wizard-step">
                <div class="step-header">
                    <h2 class="step-title">
                        <span class="step-icon">💰</span>
                        Costos Adicionales
                    </h2>
                    <p class="step-description">Herramientas, marketing y contingencia</p>
                </div>
                <!-- Tools -->
                <div class="extras-section glass-card">
                    <h4 class="section-title">${ADDITIONAL_COSTS.tools.icon} ${ADDITIONAL_COSTS.tools.title}</h4>
                    <div class="extras-grid">
                        ${Object.entries(ADDITIONAL_COSTS.tools.items).map(([key, item]) => `
                            <label class="checkbox-card">
                                <input type="checkbox" name="tool-${key}" 
                                       ${this.config.extras.tools[key] ? 'checked' : ''}>
                                <span class="checkbox-content">
                                    <span class="checkbox-name">${item.name}</span>
                                    <span class="checkbox-price">
                                        ${item.pricePerUser ? '$' + item.pricePerUser + '/user/mes' : '$' + item.price + '/mes'}
                                    </span>
                                </span>
                            </label>
                        `).join('')}
                    </div>
                </div>
                <!-- Marketing -->
                <div class="extras-section glass-card">
                    <h4 class="section-title">${ADDITIONAL_COSTS.marketing.icon} ${ADDITIONAL_COSTS.marketing.title}</h4>
                    <div class="extras-grid">
                        ${Object.entries(ADDITIONAL_COSTS.marketing.items).map(([key, item]) => `
                            <div class="marketing-item">
                                <label class="checkbox-card">
                                    <input type="checkbox" name="marketing-${key}" 
                                           ${this.config.extras.marketing[key] ? 'checked' : ''}>
                                    <span class="checkbox-content">
                                        <span class="checkbox-name">${item.name}</span>
                                        <span class="checkbox-price">
                                            $${item.min}-$${item.max}${item.perMonth ? '/mes' : ''}
                                        </span>
                                    </span>
                                </label>
                                <div class="amount-input ${this.config.extras.marketing[key] ? '' : 'hidden'}">
                                    <input type="range" min="${item.min}" max="${item.max}" 
                                           value="${this.config.extras.marketing[key]?.amount || item.min}"
                                           data-key="${key}">
                                    <span class="amount-value">$${this.config.extras.marketing[key]?.amount || item.min}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <!-- Contingency -->
                <div class="extras-section glass-card">
                    <h4 class="section-title">🛡️ Contingencia</h4>
                    <p class="section-desc">Reserva para imprevistos y cambios de alcance</p>
                    <div class="contingency-options">
                        ${CONTINGENCY_OPTIONS.map(opt => `
                            <label class="radio-card-lg ${this.config.extras.contingency === opt.value ? 'selected' : ''}">
                                <input type="radio" name="contingency" value="${opt.value}" 
                                       ${this.config.extras.contingency === opt.value ? 'checked' : ''}>
                                <span class="radio-content">
                                    <span class="radio-percent">${(opt.value * 100).toFixed(0)}%</span>
                                    <span class="radio-name">${opt.name}</span>
                                    <span class="radio-desc">${opt.description}</span>
                                </span>
                            </label>
                        `).join('')}
                    </div>
                </div>
                <!-- Final Summary -->
                <div class="final-summary glass-card">
                    <h4 class="summary-title">📊 Resumen de Configuración</h4>
                    <div class="summary-grid">
                        <div class="summary-item">
                            <span class="label">Proyecto</span>
                            <span class="value">${PROJECT_TYPES[this.config.projectType]?.name || '-'}</span>
                        </div>
                        <div class="summary-item">
                            <span class="label">Alcance</span>
                            <span class="value">${PROJECT_SCOPES[this.config.scope]?.name || '-'}</span>
                        </div>
                        <div class="summary-item">
                            <span class="label">Equipo</span>
                            <span class="value">${Object.keys(this.config.team).length} roles</span>
                        </div>
                        <div class="summary-item">
                            <span class="label">Sprints</span>
                            <span class="value">${this.config.sprints.total} × ${this.config.sprints.duration} sem</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        container.innerHTML = html;

        // Bind tool checkboxes
        container.querySelectorAll('input[name^="tool-"]').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const key = e.target.name.replace('tool-', '');
                if (e.target.checked) {
                    this.config.extras.tools[key] = true;
                } else {
                    delete this.config.extras.tools[key];
                }
            });
        });

        // Bind marketing checkboxes and sliders
        container.querySelectorAll('input[name^="marketing-"]').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const key = e.target.name.replace('marketing-', '');
                const amountDiv = e.target.closest('.marketing-item').querySelector('.amount-input');

                if (e.target.checked) {
                    amountDiv.classList.remove('hidden');
                    const item = ADDITIONAL_COSTS.marketing.items[key];
                    this.config.extras.marketing[key] = { amount: item.min };
                } else {
                    amountDiv.classList.add('hidden');
                    delete this.config.extras.marketing[key];
                }
            });
        });

        container.querySelectorAll('.amount-input input[type="range"]').forEach(slider => {
            slider.addEventListener('input', (e) => {
                const key = e.target.dataset.key;
                const value = parseInt(e.target.value);
                e.target.nextElementSibling.textContent = formatCurrency(value);

                if (this.config.extras.marketing[key]) {
                    this.config.extras.marketing[key].amount = value;
                }
            });
        });

        // Bind contingency
        container.querySelectorAll('input[name="contingency"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.config.extras.contingency = parseFloat(e.target.value);
                container.querySelectorAll('.radio-card-lg').forEach(card => {
                    card.classList.toggle('selected', card.querySelector('input').checked);
                });
            });
        });
    },

    /**
     * Complete wizard and launch dashboard
     */
    completeWizard() {
        // Set default project name if empty
        if (!this.config.projectName) {
            this.config.projectName = `Proyecto ${PROJECT_TYPES[this.config.projectType]?.name || 'Web3'}`;
        }

        // Calculate total costs
        const projectState = Calculator.calculateProjectCosts(this.config);

        // Save to localStorage
        localStorage.setItem('currentProject', JSON.stringify({
            config: this.config,
            state: projectState,
            startedAt: new Date().toISOString()
        }));

        // Launch dashboard
        App.showDashboard(projectState);
    }
};
